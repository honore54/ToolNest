import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy — ToolNest", description: "ToolNest privacy policy. We do not collect personal data. All tools run in your browser." };
export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 style={{fontFamily:"Syne, sans-serif",fontWeight:800,fontSize:"clamp(1.8rem,5vw,2.5rem)",color:"#111118",marginBottom:8}}>Privacy Policy</h1>
      <p style={{fontSize:14,color:"#6B6B78",marginBottom:40}}>Last updated: January 2025</p>
      {[
        {title:"1. Overview",body:"ToolNest (\"we\", \"us\", or \"our\") operates the website toolnest.app. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our service. We are committed to protecting your privacy. Most of our tools process data entirely within your browser and do not transmit any data to our servers."},
        {title:"2. Data We Do Not Collect",body:"We do not collect, store, or transmit the content you enter into our tools. Text you type, files you upload, passwords you check, and data you process all remain on your device. We do not require registration or account creation."},
        {title:"3. Analytics",body:"We may use anonymized analytics services to understand how visitors use our website (pages visited, browser type, country). This data does not include personally identifiable information and is used solely to improve the service."},
        {title:"4. Cookies & Advertising",body:"ToolNest may display advertisements through Google AdSense. Google AdSense uses cookies to serve relevant ads based on your visits to this and other websites. You can opt out of personalized advertising by visiting Google's Ad Settings. We use cookies to remember your preferences and improve your experience. By using this site, you consent to our use of cookies in accordance with this policy."},
        {title:"5. Third-Party APIs",body:"Some tools (e.g., currency converter, IP address lookup) make requests to free third-party APIs (such as ExchangeRate-API and ipapi.co) to fetch live data. These services have their own privacy policies. No personal data is sent to these services beyond what is inherent in a standard HTTPS request (such as your IP address)."},
        {title:"6. Children's Privacy",body:"Our service is not directed to children under 13. We do not knowingly collect personal information from children under 13."},
        {title:"7. Changes to This Policy",body:"We may update this privacy policy from time to time. We will notify users of any changes by posting the new policy on this page with an updated date."},
        {title:"8. Contact",body:"If you have questions about this privacy policy, please contact us at the address provided on our Contact page."},
      ].map(s=>(
        <div key={s.title} style={{marginBottom:28}}>
          <h2 style={{fontFamily:"Syne, sans-serif",fontWeight:700,fontSize:18,color:"#111118",marginBottom:8}}>{s.title}</h2>
          <p style={{fontSize:14,color:"#444450",lineHeight:1.8}}>{s.body}</p>
        </div>
      ))}
    </div>
  );
}
