import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "关于",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
        关于
      </h1>
      <div className="prose mt-8">
        <p>你好，欢迎来到{site.name}。</p>
        <p>这里记录我在技术、阅读与生活里的一些想法。</p>
        <p>写得慢一点，想得久一点。希望你能在这里找到一些共鸣。</p>
      </div>
    </div>
  );
}