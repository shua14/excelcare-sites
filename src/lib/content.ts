import wayne from '../content/wayne.json';
import { siteConfig } from '../site.config';

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export type Content = typeof wayne;

export function getContent(): Content {
  return wayne;
}

export function getSite() {
  return siteConfig;
}

export function asset(path: string) {
  return `${siteConfig.assetBase}/${path}`;
}
