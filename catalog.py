"""Refresh the static search index with python catalog.py. No map files are mirrored."""
import gzip
import json
from pathlib import Path
import re
from urllib.request import urlopen


def assets():
    offset = 0
    while True:
        url = ('https://ambientcg.com/api/v3/assets?limit=500&type=material,atlas,decal'
               f'&include=type,title,tags,previews,thumbnails&offset={offset}')
        with urlopen(url, timeout=60) as response:
            page = json.load(response)
        if not page['assets']:
            raise ValueError('Incomplete catalog')
        yield from page['assets']
        offset += len(page['assets'])
        if offset >= page['totalResults']:
            return


def write_catalog(records):
    rows = {}
    for item in records:
        key = item['id']
        if not re.fullmatch('[a-zA-Z0-9]+', key):
            raise ValueError(f'Unexpected asset ID {key}')
        urls = ' '.join(p['url'] for p in item['previews'])
        prefix = f'https://f003.backblazeb2.com/file/ambientCG-Web/media/surface-preview/{key}/{key}_SQ_'
        kind = next((name for name in ('Displacement', 'Color') if prefix + name + '.jpg' in urls), None)
        if not kind:
            continue
        if not item['thumbnails']['256-WEBP'].endswith('/256-WEBP/' + key + '.webp'):
            raise ValueError(f'Unexpected thumbnail path for {key}')
        rows[key] = [key, item['title'], kind, ' '.join(item['tags'])]
    if len(rows) < 2000:
        raise ValueError('Unexpected catalog size')
    data = json.dumps(list(rows.values()), separators=(',', ':')).encode()
    target = Path(__file__).with_name('catalog.bin')
    temporary = target.with_suffix('.tmp')
    temporary.write_bytes(gzip.compress(data, mtime=0))
    temporary.replace(target)
    print(len(rows), 'textures')


if __name__ == '__main__':
    write_catalog(assets())
