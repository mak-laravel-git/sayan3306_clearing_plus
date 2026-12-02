import type { Metadata } from "next"

import { LegalArticle } from "@/components/site/legal-article"
import { cookiePolicy } from "@/content/pages/legal"
import { toMetadata } from "@/lib/seo/metadata"
import { fetchPageSeo } from "@/lib/seo/public"

const PATH = "/cookie-policy"

export async function generateMetadata(): Promise<Metadata> {
  return toMetadata(await fetchPageSeo(PATH))
}

export default async function CookiePolicyPage() {
  return <LegalArticle page={cookiePolicy} path={PATH} seo={await fetchPageSeo(PATH)} />
}
