import json,subprocess,sys,os,time
L=sys.argv[1]; tx=json.load(open('vo/tx2.json'))[L]
for k in 'u1 u3 ramp mg go sup man base hook side top empty g1 rush g2 mg1 b2'.split():
    f=f'vo/{L}/{k}.mp3'
    if os.path.exists(f) and open(f,'rb').read(1)!=b'{': continue
    b=json.dumps({'text':os.environ.get('TAG','[shouting] ')+tx[k],'model_id':'eleven_v3','language_code':L,'voice_settings':{'stability':.5}})
    for t in range(4):
        r=subprocess.run(['curl','-s','-m','60','-o',f,'-w','%{http_code}','-X','POST','https://api.elevenlabs.io/v1/text-to-speech/hjCvGtSCRPyjYwe2lDf1?output_format=mp3_44100_64','-H','content-type: application/json','-d',b],capture_output=True,text=True).stdout
        if r=='200': break
        print(k,r,open(f,'rb').read(200)); time.sleep(3)
    s=subprocess.run(['curl','-s','-m','60','https://api.elevenlabs.io/v1/speech-to-text','-F','model_id=scribe_v1','-F','language_code='+L,'-F','file=@'+f],capture_output=True,text=True).stdout
    print(L,k,'|',tx[k],'|',json.loads(s).get('text') if s[:1]=='{' else s[:80],flush=True)
