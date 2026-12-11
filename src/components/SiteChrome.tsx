import { getCategories } from '@/lib/docs'
import { ChromeShell } from './ChromeShell'

export async function SiteChrome({ children }: { children: React.ReactNode }) {
  const categories = await getCategories()
  return <ChromeShell categories={categories}>{children}</ChromeShell>
}
