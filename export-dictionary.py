import json,csv,sqlite3,hashlib,pathlib,shutil,gzip
p=pathlib.Path('_site')
d=json.loads((p/'dictionary.json').read_text())
db=p/'dictionary.sqlite'
db.unlink(missing_ok=True)
con=sqlite3.connect(db)
con.execute('CREATE TABLE dictionary (english TEXT PRIMARY KEY, code TEXT UNIQUE NOT NULL, category TEXT NOT NULL)')
count=0
with (p/'dictionary.csv').open('w',encoding='utf-8',newline='') as cf,(p/'dictionary.txt').open('w',encoding='utf-8') as tf,(p/'dictionary.min.json').open('w',encoding='utf-8') as jf:
 w=csv.writer(cf);w.writerow(['english','code','category']);jf.write('{')
 for category,entries in d['categories'].items():
  con.executemany('INSERT INTO dictionary VALUES (?,?,?)',((word,code,category) for word,code in entries.items()))
  for word,code in entries.items():
   w.writerow([word,code,category]);tf.write(word+'\t'+code+'\n')
   if count:jf.write(',')
   jf.write(json.dumps(word,ensure_ascii=False)+':'+json.dumps(code));count+=1
 jf.write('}')
con.commit()
assert con.execute('SELECT count(*) FROM dictionary').fetchone()[0]==count
con.close()
files=['dictionary.json','dictionary.min.json','dictionary.csv','dictionary.txt','dictionary.sqlite','translator.mjs','SOURCES.md','DEVELOPERS.md']
for name in files[:5]:
 with (p/name).open('rb') as src,gzip.GzipFile(filename=str(p/(name+'.gz')),mode='wb',mtime=0) as dst:shutil.copyfileobj(src,dst)
files+= [name+'.gz' for name in files[:5]]
def digest(path):
 with path.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
manifest={'version':d['version'],'entry_count':count,'license':'See SOURCES.md; Wiktionary-derived data CC BY-SA 4.0','files':{name:{'bytes':(p/name).stat().st_size,'sha256':digest(p/name)} for name in files}}
(p/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print('Exported',count,'entries in five formats')
