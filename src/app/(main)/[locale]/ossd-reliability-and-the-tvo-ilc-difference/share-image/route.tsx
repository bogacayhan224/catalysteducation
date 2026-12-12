import { ImageResponse } from "next/og";
import { isReliabilityVisible } from "@/lib/ossd-reliability";

export async function GET(_request: Request, {params}: {params:Promise<{locale:string}>}) {
  if (!isReliabilityVisible() || (await params).locale !== "en") return new Response("Not Found",{status:404,headers:{"X-Robots-Tag":"noindex, nofollow"}});
  return new ImageResponse(
    <div style={{display:"flex",flexDirection:"column",justifyContent:"space-between",width:"100%",height:"100%",background:"#f6f3ed",color:"#1f1d1a",padding:"60px 70px",borderLeft:"18px solid #8b1e2d"}}>
      <div style={{display:"flex",fontSize:25,color:"#8b1e2d"}}>CATALYST EDUCATION · RESEARCH GUIDE</div>
      <div style={{display:"flex",flexDirection:"column"}}>
        <div style={{display:"flex",fontSize:28,marginBottom:22}}>OSSD reliability and choosing the right institution</div>
        <div style={{display:"flex",fontSize:49,lineHeight:1.18}}>The name of a diploma matters,</div>
        <div style={{display:"flex",fontSize:49,lineHeight:1.18,color:"#8b1e2d",fontWeight:700}}>and so does the institution behind it.</div>
      </div>
      <div style={{display:"flex",fontSize:24}}>Institutional structure · Academic process · Sourced research</div>
    </div>,{width:1200,height:630},
  );
}
