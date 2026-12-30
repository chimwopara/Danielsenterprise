from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.utils import simpleSplit
from reportlab.lib.colors import HexColor
from pathlib import Path
root=Path(__file__).resolve().parent.parent/'public'
c=Canvas(str(root/'empowered-sponsorship.pdf'),pagesize=(612,792))
c.setTitle('EMPOWERED | Sponsorship opportunities')
c.setAuthor('Daniel’s Enterprise')
navy='#102F3D';gold='#FFCE19';white='#FFFFFF'
def rect(x,y,w,h,col):
 c.setFillColor(HexColor(col));c.rect(x,792-y-h,w,h,fill=1,stroke=0)
def text(x,y,s,size=12,col=navy,b=True):
 f='Helvetica-Bold' if b else 'Helvetica'
 assert c.stringWidth(s,f,size)+x<609,s
 c.setFont(f,size);c.setFillColor(HexColor(col));c.drawString(x,792-y,s)
def lines(x,y,s,w,size=12,col=navy):
 for l in simpleSplit(s,'Helvetica',size,w):
  text(x,y,l,size,col,False);y+=size*1.42
 return y
rect(0,0,612,792,white)
rect(0,0,612,238,navy)
c.drawImage(str(root/'3cf3516d9e4862.jpeg'),374,554,238,238)
rect(37,34,32,4,gold)
text(37,62,'DANIEL’S ENTERPRISE    /    EDMONTON',10,gold)
text(35,118,'EMPOWERED',42,white)
text(37,145,'Business & Leadership Conference',16,white)
text(37,198,'Sponsorship opportunities',19,gold)
text(37,278,'What could your organization make possible?',22)
lines(37,303,'EMPOWERED brings entrepreneurs, tradespeople, professionals and young people together in Edmonton to explore how faith shapes decisions at work. Choose a focus below or suggest a contribution that fits your team.',536,12)
for i,(name,s) in enumerate([
('Community access','Help someone attend by covering registration or transportation costs. Tell us which group you would like to reach and how many people you hope to support.'),
('Learning sessions','Offer a speaker, materials or funding for a practical workshop. Suggest a topic and a skill you want participants to take home.'),
('Business showcase','Help local businesses exhibit their work by providing display equipment, space or financial support. You can also enquire about your own exhibition table.')]):
 y=378+i*77
 rect(37,y-15,31,26,gold);text(45,y+3,'0'+str(i+1),13)
 text(83,y,name,16)
 assert lines(83,y+20,s,490,11.5)<=y+68
rect(0,600,612,192,navy)
text(37,636,'Start a sponsorship conversation',21,white)
lines(37,662,'Email your organization’s name, preferred focus and proposed cash or in-kind contribution. Ask about the next date, availability, recognition and reporting. The team will discuss terms with you before either side commits.',530,12,white)
text(37,743,'info@danielsenterprise.ca',15,gold)
text(378,743,'+1 (587) 969-5534',15,gold)
c.linkURL('mailto:info@danielsenterprise.ca?subject=EMPOWERED%20sponsorship',(36,42,263,67),relative=0)
c.linkURL('tel:+15879695534',(377,42,556,67),relative=0)
c.save()
