"""Verify the generated sitemap and all its indexable pages."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
import json, xml.etree.ElementTree as ET
root=Path("dist")
origin="https://orvalia.com.br"
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.headings=[]; self.meta={}; self.canonical=[]; self.images=[]; self.schemas=[]; self.capture=False; self.schema=""; self.title=""; self.in_title=False
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag in ("h1","h2","h3","h4","h5","h6"): self.headings.append(int(tag[1]))
        if tag=="meta": self.meta.setdefault(a.get("name") or a.get("property"),[]).append(a.get("content",""))
        if tag=="link" and a.get("rel")=="canonical": self.canonical.append(a.get("href"))
        if tag=="img": self.images.append(a)
        if tag=="title": self.in_title=True
        if tag=="script" and a.get("type")=="application/ld+json": self.capture=True; self.schema=""
    def handle_data(self,data):
        if self.capture: self.schema+=data
        if self.in_title: self.title+=data
    def handle_endtag(self,tag):
        if tag=="title": self.in_title=False
        if tag=="script" and self.capture: self.schemas.append(json.loads(self.schema)); self.capture=False
ns={"s":"http://www.sitemaps.org/schemas/sitemap/0.9"}
urls=[node.text for node in ET.parse(root/"sitemap.xml").findall("s:url/s:loc",ns)]
assert urls and len(urls)==len(set(urls))
assert f"Sitemap: {origin}/sitemap.xml" in (root/"robots.txt").read_text()
llms=(root/"llms.txt").read_text()
for slug in ["consultoria-comercial","gestao-empresarial","marketing-digital","automacao-empresarial"]:
    assert f"{origin}/{slug}/" in llms
errors=[]; images=0
for url in urls:
    try:
        path=urlparse(url).path.strip("/")
        p=Page(); p.feed((root/path/"index.html").read_text())
        assert p.canonical==[url], "canonical"
        assert p.title.strip(), "title"
        assert len(p.meta.get("description",[]))==1 and p.meta["description"][0].strip(), "description"
        assert not any("noindex" in x.lower() for x in p.meta.get("robots",[])), "noindex"
        assert p.headings.count(1)==1, "H1 count"
        assert all(b<=a+1 for a,b in zip([0]+p.headings,p.headings)), f"heading hierarchy {p.headings}"
        assert p.schemas, "missing JSON-LD"
        assert all("alt" in a for a in p.images), "missing alt"
        assert p.meta.get("og:image"), "missing OG image"
        images+=len(p.images)
    except Exception as e: errors.append(f"{url}: {e}")
assert not errors, "\n".join(errors)
print(f"PASS: {len(urls)} sitemap URLs; metadata, canonical, H1, headings, schema, OG, {images} image alt attributes, robots, sitemap and llms.")
