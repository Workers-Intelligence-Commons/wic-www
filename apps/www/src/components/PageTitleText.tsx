// Astro hands slot content to React components as pre-rendered HTML, but PageTitle measures the words
// of its children and needs a plain string, so the text comes in through a prop.
import { PageTitle, type PageTitleProps } from "@workers-intelligence-commons/components";

export default function PageTitleText({ text, ...rest }: Omit<PageTitleProps, "children"> & { text: string }) {
  return <PageTitle {...rest}>{text}</PageTitle>;
}
