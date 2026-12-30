from pathlib import Path
import sys, unittest
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
import check_kape as k

class Monitor(unittest.TestCase):
    def test_catalog(self):
        db=k.read_catalog()
        refs=k.impact(db,[])
        self.assertIn('Prefetch',refs[db['kape']['Prefetch']])
        self.assertIn('Prefetch',refs[db['modules']['PECmd']['path']])
    def test_delta(self):
        a={'old.tkape':'a','x.mkape':'b','gone.tkape':'c','same':'d'}
        b={'new.tkape':'a','x.mkape':'e','fresh.mkape':'f','same':'d'}
        self.assertEqual(k.compare(a,b),[('Added','','fresh.mkape'),('Modified','x.mkape','x.mkape'),('Removed','gone.tkape',''),('Renamed','old.tkape','new.tkape')])
        self.assertEqual(k.compare(a,a),[])
        self.assertFalse(any(x[0]=='Renamed' for x in k.compare({'a':'1','b':'1'},{'c':'1'})))
    def test_report(self):
        data=dict(kape={'Prefetch':'Prefetch.tkape'},modules={'PECmd':{'path':'PECmd.mkape'}},artifacts=[dict(k='Prefetch',name='Prefetch',modules=['PECmd'])],revision='a'*40)
        rows=[dict(artifact='Extra',technique_id='T1059.001',kape_modules='PECmd')]
        text=k.report('a'*40,'b'*40,[('Modified','PECmd.mkape','PECmd.mkape'),('Removed','Prefetch.tkape','')],data,rows)
        for item in ['Extra (T1059.001)',' — Prefetch','Modules (1)','Targets (1)','Other files (0)']:
            self.assertIn(item,text)
if __name__=='__main__':unittest.main()
