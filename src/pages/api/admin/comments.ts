import type { NextApiRequest, NextApiResponse } from 'next';
import { createClient } from 'next-sanity';
import groq from 'groq';
import {
  ADMIN_COOKIE_NAME,
  getCookieFromHeader,
  verifyAdminSessionToken,
} from '@/lib/adminAuth';

function getClient() {
  return createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'y21qypsp',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
    apiVersion: '2024-03-27',
    useCdn: false,
    token: process.env.SANITY_API_TOKEN,
  });
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', 'no-store');

  const token = getCookieFromHeader(req.headers.cookie, ADMIN_COOKIE_NAME);
  if (!(await verifyAdminSessionToken(token))) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const client = getClient();

  if (req.method === 'GET') {
    try {
      const comments = await client.fetch(groq`
        *[_type == "comment"] | order(_createdAt desc) {
          _id,
          name,
          email,
          comment,
          approved,
          _createdAt,
          "postTitle": post->title
        }
      `);
      return res.status(200).json({ comments });
    } catch (error) {
      console.error('Admin GET comments error:', error);
      return res.status(500).json({ message: 'Failed to load comments.' });
    }
  }

  if (!process.env.SANITY_API_TOKEN) {
    return res.status(503).json({
      message: 'SANITY_API_TOKEN is missing. Add a Sanity Write token to moderate comments.',
    });
  }

  if (req.method === 'PATCH') {
    const { id, approved } = req.body || {};
    if (!id || typeof approved !== 'boolean') {
      return res.status(400).json({ message: 'Comment ID and approved boolean are required.' });
    }
    try {
      await client.patch(id).set({ approved }).commit();
      return res.status(200).json({ updated: id, approved });
    } catch (error) {
      console.error('Admin PATCH comment error:', error);
      return res.status(500).json({ message: 'Failed to update comment.' });
    }
  }

  if (req.method === 'DELETE') {
    const { id } = req.query;
    if (!id || typeof id !== 'string') {
      return res.status(400).json({ message: 'Comment ID is required.' });
    }
    try {
      await client.delete(id);
      return res.status(200).json({ deleted: id });
    } catch (error) {
      console.error('Admin DELETE comment error:', error);
      return res.status(500).json({ message: 'Failed to delete comment.' });
    }
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
