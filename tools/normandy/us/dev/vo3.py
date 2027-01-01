# 영국·프랑스·독일 편 목소리(ElevenLabs). python3 vo3.py <tx.json> <나올 폴더>  → w_<언어>_<나라>_<글>.mp3
# tx.json 은 game.js 의 TX 에서 뽑은 {en:{gb_b1:..},ko:{..}}. 프랑스 잠입 대사 가운데 들키기 전 것은 속삭인다
import json,subprocess,sys,os,time
tx=json.load(open(sys.argv[1]));out=sys.argv[2];os.makedirs(out,exist_ok=True)
for L in tx:
    for k,t in tx[L].items():
        f=f'{out}/w_{L}_{k}.mp3'
        if os.path.exists(f) and os.path.getsize(f)>3000 and open(f,'rb').read(1)!=b'{': continue
        tag='[whispering] ' if k in ('fr_f1','fr_f2','fr_fk','fr_fc','fr_lost') else '[shouting] '
        b=json.dumps({'text':tag+t,'model_id':'eleven_v3','language_code':L,'voice_settings':{'stability':.5}})
        for n in range(4):
            r=subprocess.run(['curl','-s','-m','60','-o',f,'-w','%{http_code}','-X','POST','https://api.elevenlabs.io/v1/text-to-speech/hjCvGtSCRPyjYwe2lDf1?output_format=mp3_44100_64','-H','content-type: application/json','-d',b],capture_output=True,text=True).stdout
            if r=='200': break
            print(k,r,open(f,'rb').read(160),flush=True); time.sleep(3)
        print(L,k,os.path.getsize(f),flush=True)
