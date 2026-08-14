export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  readingMinutes: number;
  content: string;
}

export function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export const posts: Post[] = [
  {
    slug: "why-i-start-blogging",
    title: "开始写博客的理由",
    date: "2026-08-14",
    excerpt: "记录，是为了在信息洪流里，留住属于自己的那一小段思考。",
    tags: ["随笔"],
    readingMinutes: 4,
    content: `写作是这个时代为数不多能让人慢下来的事情。

我们每天接收的信息太多，而真正沉淀下来的太少。开这个博客，是想给自己留一块安静的地方，把零散的念头整理成文字。

## 为什么是博客

社交媒体上的表达往往是即时的、被切割的。而一篇博客文章，允许你：

- 把一个想法想清楚，而不是抛出半句话
- 保持内容的长久可访问性，而不是沉没在时间线里
- 用属于自己的域名和排版，留下个人印记

## 写什么

不给自己设限。技术、读书、生活，偶尔的碎碎念，都可以。

> 写作不是把想清楚的东西写下来，而是在写的过程中把事情想清楚。

希望这里能持续更新下去。`,
  },
  {
    slug: "minimal-digital-life",
    title: "极简主义的数字生活",
    date: "2026-08-06",
    excerpt: "做减法之后，注意力反而回到了真正重要的事情上。",
    tags: ["生活方式"],
    readingMinutes: 3,
    content: `过去一年，我试着给生活里的东西做减法，结果意外地轻松了不少。

## 从桌面开始

删掉了桌面上堆积的图标，只保留最常用的几个应用。一个干净的开始，会让人更专注。

## 数字物品的断舍离

- 退订了大部分不再看的邮件订阅
- 卸载了三个月没有打开过的应用
- 把照片和文件归档，而不是随手乱放

## 极简不是目的

极简本身不是目标，它只是帮你把注意力放回真正重要的事情上的一种方式。`,
  },
  {
    slug: "how-to-build-a-blog",
    title: "如何搭建一个个人博客",
    date: "2026-07-28",
    excerpt: "从技术选型到部署上线，分享我搭建这个博客的完整思路。",
    tags: ["教程"],
    readingMinutes: 5,
    content: `这个博客是用 Next.js 搭建的。如果你也想拥有一个自己的博客，可以跟着下面的思路来。

## 为什么选 Next.js

Next.js 提供了良好的开发体验和开箱即用的静态生成能力，非常适合个人博客。

## 大致步骤

1. 初始化项目：使用 create-next-app 脚手架
2. 准备内容：把文章以 Markdown 的形式组织起来
3. 设计排版：确定字体、留白与配色
4. 部署上线：推送到 Vercel 或自建服务器

## 一点建议

先跑起来，再慢慢完善。一个朴素的博客，胜过一百个停留在计划里的完美设计。`,
  },
];