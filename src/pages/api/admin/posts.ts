import type { NextApiRequest, NextApiResponse } from 'next';
import { createClient } from 'next-sanity';
import groq from 'groq';
import {
  ADMIN_COOKIE_NAME,
  getCookieFromHeader,
  verifyAdminSessionToken,
} from '@/lib/adminAuth';

function getWriteClient() {
  const token = process.env.SANITY_API_TOKEN;
  if (!token) return null;
  return createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'y21qypsp',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
    apiVersion: '2024-03-27',
    useCdn: false,
    token,
  });
}

function getReadClient() {
  return createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'y21qypsp',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
    apiVersion: '2024-03-27',
    useCdn: false,
    token: process.env.SANITY_API_TOKEN,
  });
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 96);
}

function textToPortableText(content: string) {
  const paragraphs = content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return paragraphs.map((block, index) => {
    let style: 'normal' | 'h2' | 'h3' | 'blockquote' = 'normal';
    let text = block;

    if (block.startsWith('### ')) {
      style = 'h3';
      text = block.slice(4).trim();
    } else if (block.startsWith('## ')) {
      style = 'h2';
      text = block.slice(3).trim();
    } else if (block.startsWith('> ')) {
      style = 'blockquote';
      text = block.slice(2).trim();
    }

    return {
      _type: 'block',
      _key: `blk_${Date.now()}_${index}`,
      style,
      markDefs: [],
      children: [
        {
          _type: 'span',
          _key: `spn_${Date.now()}_${index}`,
          text,
          marks: [],
        },
      ],
    };
  });
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', 'no-store');

  const token = getCookieFromHeader(req.headers.cookie, ADMIN_COOKIE_NAME);
  if (!(await verifyAdminSessionToken(token))) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  if (req.method === 'GET') {
    try {
      const client = getReadClient();
      const posts = await client.fetch(groq`
        *[_type == "post"] | order(publishedAt desc) {
          _id,
          title,
          "slug": slug.current,
          excerpt,
          readTime,
          publishedAt,
          "tag": categories[0]->title
        }
      `);
      return res.status(200).json({
        posts,
        hasWriteToken: Boolean(process.env.SANITY_API_TOKEN),
      });
    } catch (error) {
      console.error('Admin GET posts error:', error);
      return res.status(500).json({ message: 'Failed to load posts from Sanity.' });
    }
  }

  const writeClient = getWriteClient();
  if (!writeClient) {
    return res.status(503).json({
      message: 'SANITY_API_TOKEN is missing. Add a Sanity Editor/Write token to your environment variables.',
    });
  }

  if (req.method === 'POST') {
    const { title, slug, excerpt, readTime, body, publishedAt } = req.body || {};
    if (!title || !excerpt || !body) {
      return res.status(400).json({ message: 'Title, excerpt, and body are required.' });
    }

    try {
      const cleanSlug = slugify(slug || title);
      const created = await writeClient.create({
        _type: 'post',
        title: String(title).trim(),
        slug: { _type: 'slug', current: cleanSlug },
        excerpt: String(excerpt).trim().slice(0, 200),
        readTime: String(readTime || '5 min read').trim(),
        publishedAt: publishedAt || new Date().toISOString(),
        body: textToPortableText(String(body)),
      });

      return res.status(201).json({ post: created });
    } catch (error) {
      console.error('Admin POST post error:', error);
      return res.status(500).json({ message: 'Failed to create post in Sanity.' });
    }
  }

  if (req.method === 'DELETE') {
    const { id } = req.query;
    if (!id || typeof id !== 'string') {
      return res.status(400).json({ message: 'Post ID is required.' });
    }

    try {
      await writeClient.delete(id);
      return res.status(200).json({ deleted: id });
    } catch (error) {
      console.error('Admin DELETE post error:', error);
      return res.status(500).json({ message: 'Failed to delete post.' });
    }
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
