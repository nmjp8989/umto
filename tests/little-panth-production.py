import importlib.util, pathlib, sys, unittest
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parents[1]/"tools"))
spec=importlib.util.spec_from_file_location("production",pathlib.Path(__file__).resolve().parents[1]/"tools/little-panth-production.py")
p=importlib.util.module_from_spec(spec);spec.loader.exec_module(p)
class Tracker(unittest.TestCase):
    def setUp(self):self.db={"reviews":{},"exports":[]};self.known={"005","034"};self.req={"version":1,"mode":"export","name":"vol1aesops","episodes":["005","034"],"reviews":{},"browserExports":[]}
    def test_unapproved_rejected(self):
        with self.assertRaisesRegex(ValueError,"approved first"):p.validate(self.req,self.db,self.known)
    def test_reject_then_restore(self):
        review={"checked":False,"approved":False,"rejected":True,"changedAt":"2026-12-20T20:00:00.000Z"}
        save=dict(self.req,mode="save",episodes=[],reviews={"005":review})
        p.validate(save,self.db,self.known)
        self.assertTrue(self.db["reviews"]["005"]["rejected"])
        with self.assertRaisesRegex(ValueError,"approved first"):
            p.validate(dict(self.req,episodes=["005"]),self.db,self.known)
        review.update(checked=True,approved=True)
        with self.assertRaisesRegex(ValueError,"rejected episode"):
            p.validate(save,self.db,self.known)
        review.update(approved=False,rejected=False,changedAt="2026-12-20T20:01:00.000Z")
        p.validate(save,self.db,self.known)
        self.assertNotIn("rejected",self.db["reviews"]["005"])
        self.assertFalse(self.db["reviews"]["005"]["approved"])
    def test_approved(self):
        self.req["reviews"]={i:{"checked":True,"approved":True,"changedAt":"2026-11-24T20:00:00.000Z"} for i in self.known}
        self.assertEqual(p.validate(self.req,self.db,self.known),("export","vol1aesops",["005","034"]))
        self.assertEqual(self.db["exports"],[])
    def test_approval_requires_check(self):
        self.req["reviews"]={"005":{"checked":False,"approved":True,"changedAt":"2026-11-24T20:00:00.000Z"}}
        with self.assertRaisesRegex(ValueError,"requires a checked"):p.validate(self.req,self.db,self.known)
    def test_existing_filename(self):
        self.db["exports"]=[{"id":"github-1","name":"VOL1AESOPS"}]
        with self.assertRaisesRegex(ValueError,"already used"):p.validate(self.req,self.db,self.known)
    def test_youtube_settings(self):
        self.assertEqual(p.youtube_options(self.req),(False,""))
        self.req.update(youtubeRequested=True,youtubeTitle="Little Panth | Volume 1")
        self.assertEqual(p.youtube_options(self.req),(True,"Little Panth | Volume 1"))
        self.req["youtubeRequested"]="true"
        with self.assertRaisesRegex(ValueError,"Invalid YouTube"):p.youtube_options(self.req)
        self.req.update(youtubeRequested=True,mode="save")
        with self.assertRaisesRegex(ValueError,"requires a video"):p.youtube_options(self.req)
    def test_watermark_and_metadata_only(self):
        self.req["watermark"]=False
        self.assertEqual(p.youtube_options(self.req),(False,""))
        self.req["watermark"]="false"
        with self.assertRaisesRegex(ValueError,"watermark"):p.youtube_options(self.req)
        self.req["watermark"]=True
        self.db["exports"]=[{"kind":"github","runId":"12345","name":"vol1aesops","episodes":["005","034"],"youtubeUpload":{"status":"private"}}]
        self.req.update(youtubeAction="update",metadataRunId="12345",youtubeTitle="Read Along Punjabi Stories",youtubeDescription="A Punjabi story collection",youtubeTags="Little Panth, Punjabi stories")
        self.assertEqual(p.metadata_entry(self.req,self.db)[0]["runId"],"12345")
        with self.assertRaisesRegex(ValueError,"separate metadata plan"):p.validate(self.req,self.db,self.known)
        self.req["episodes"]=["005"]
        with self.assertRaisesRegex(ValueError,"does not match"):p.metadata_entry(self.req,self.db)
    def test_save_only(self):
        self.req.update(mode="save",name="",episodes=[])
        self.assertEqual(p.validate(self.req,self.db,self.known),("save","",[]))
if __name__=="__main__":unittest.main()
