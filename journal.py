"""Collect published Markdown articles before rendering the section and archive pages."""
from datetime import date
from html.parser import HTMLParser
from mkdocs.exceptions import PluginError


class PlainText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []

    def handle_data(self, data):
        self.parts.append(data)


def on_env(env, config, files):
    posts = []
    sections = config.extra['sections']
    for f in files.documentation_pages():
        if not f.src_uri.startswith('posts/'):
            continue
        p = f.page
        section = p.meta.get('section')
        if section not in sections:
            raise PluginError(f"{f.src_uri} 缺少有效的 section，请选用 {', '.join(sections)}")
        try:
            day = date.fromisoformat(str(p.meta.get('date')))
        except ValueError as exc:
            raise PluginError(f'{f.src_uri} 需要 YYYY-MM-DD 格式的 date') from exc
        body = PlainText()
        body.feed(p.content)
        posts.append(dict(title=p.title, url=p.url, date=day.isoformat(), section=section,
                          text=' '.join(' '.join(body.parts).split())))
    env.globals['posts'] = sorted(posts, key=lambda post: post['date'], reverse=True)
    return env
