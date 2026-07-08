/**
 * Footer 组件
 * 页面底部，展示版权信息
 */

export default function Footer() {
  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} Amos. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
