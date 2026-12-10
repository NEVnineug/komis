"""Normalize scraped inventory (cars.json from the current komis.com.ua) into src/data/cars.json."""
import json, re, sys
src, dst = sys.argv[1], sys.argv[2]
cars = json.load(open(src, encoding='utf-8'))
MULTI = ['Land Rover', 'Mercedes-Benz', 'Заз-Daewoo', 'Alfa Romeo']
FIX = {'BMX Х5': 'BMW X5', 'Сitroen Berlingo': 'Citroen Berlingo', 'Chevrolet  Cruze': 'Chevrolet Cruze',
       'AUDI S5': 'Audi S5', 'Mercedes-Benz А 150': 'Mercedes-Benz A 150', 'BMW X5 М50D': 'BMW X5 M50D',
       'Chevrolet Aveo, 2005': 'Chevrolet Aveo', 'BMW X4 2019': 'BMW X4', 'ЗАЗ Lanos': 'ЗАЗ Lanos',
       'MINI Cooper': 'Mini Cooper', 'SEAT Altea XL': 'Seat Altea XL', 'SEAT Exeo': 'Seat Exeo',
       'BMW 528I': 'BMW 528i', 'Nissan TIIDA': 'Nissan Tiida', 'BMW I3': 'BMW i3'}
BRAND_NORM = {'ЗАЗ': 'ЗАЗ', 'Заз-Daewoo': 'ЗАЗ', 'Mini': 'Mini', 'Seat': 'Seat'}
out = []
for c in cars:
    name = re.sub(r'\s+', ' ', FIX.get(c['name'], c['name'])).strip()
    brand = next((b for b in MULTI if name.startswith(b)), name.split(' ')[0])
    model = name[len(brand):].strip() or name
    brand = BRAND_NORM.get(brand, brand)
    if brand == 'ЗАЗ' and name.startswith('Заз-Daewoo'):
        name = 'ЗАЗ ' + model
    gal = [g for g in c['gallery'] if 'komis-auto' not in g]
    out.append({
        'slug': c['slug'], 'name': name, 'brand': brand, 'model': model,
        'price': c['price'], 'oldPrice': c.get('oldPrice'), 'lease': c.get('lease'),
        'year': c.get('year'), 'mileage': c.get('mileage'), 'engine': c.get('engine'),
        'fuel': c.get('fuel'), 'gearbox': c.get('gearbox'), 'drive': c.get('drive'),
        'body': c.get('body'), 'origin': c.get('origin'), 'city': c.get('city'), 'vin': c.get('vin'),
        'img': gal[0] if gal else c['thumb'], 'thumb': c['thumb'], 'gallery': gal,
        'equipment': c.get('equipment', []), 'options': c.get('options', []),
    })
json.dump(out, open(dst, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), sorted(set(c['brand'] for c in out)))
