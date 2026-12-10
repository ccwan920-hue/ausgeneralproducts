import type { Language } from "./i18n";

export function TermsContent({ lang }: { lang: Language }) {
  if (lang === "zh") {
    return (
      <div className="legal-copy">
        <p className="legal-kicker">AUSTRALIA GENERAL PRODUCTS PTY LTD（澳洲通用產品有限公司）</p>
        <h3>1. 總則</h3>
        <p>1.1 瀏覽、存取或以其他方式使用本網站及本公司社群媒體頁面（「本網站」），即表示您接受本使用條款與細則（「本協議」）。</p>
        <p>1.2 本網站由 Australia General Products Pty Ltd（ABN 91 678 917 103）擁有並營運。本網站及本協議中提及之「我們」、「本公司」及「AGP」均指 Australia General Products Pty Ltd。</p>
        <p>1.3 本協議受澳洲維多利亞州法律管轄。任何爭議均受維多利亞州法院專屬管轄。若您於澳洲境外存取本網站，請自行遵守當地適用法律。</p>
        <p>1.4 本公司得隨時更新本協議，修訂內容自公佈時生效。繼續使用本網站即視為您接受修訂後的條款。</p>

        <h3>2. 存取與使用</h3>
        <p>2.1 您僅得依法律及本協議允許之方式使用本網站。</p>
        <p>2.2 您不得從事任何干擾本網站、伺服器或安全機制之行為；不得使用資料探勘、自動化機器人或螢幕擷取工具；未經許可不得複製或散佈內容；亦不得重製、修改、出售、改編、反向工程或反組譯本網站任何部分。</p>
        <p>2.3 若發現詐欺、濫用或違法行為，本公司得依法向相關主管機關舉報。</p>
        <p>2.4 本公司不保證本網站隨時可用且永不中斷。</p>
        <p>2.5 若您提供個人資料，本公司將依《隱私權政策》妥善處理。</p>

        <h3>3. 本網站資訊與智慧財產權</h3>
        <p>3.1 使用者須自行評估產品、服務及資訊之適用性。本公司致力確保資訊正確與即時，但不對過時或誤差資訊承擔法律責任。</p>
        <p>3.2 Australia General Products Pty Ltd 擁有並商業化與 GikBan™ 品牌產品行銷及生產相關之智慧財產權。</p>
        <p>3.3 本公司擁有或獲授權使用本網站所有素材與智慧財產權。未經書面許可，不得轉載、重製、傳輸或散佈，惟供個人非商業用途保留一份附完整版權聲明之副本除外。</p>
        <p>3.4 本網站任何內容均不構成授予使用所展示智慧財產權之授權或權利。本公司保留依法維護智慧財產權之一切權利。</p>
        <p>3.5 透過本網站傳送之任何訊息或資料均視為非機密性質，AGP 得於合法業務範圍內使用，無須另行通知或支付費用。</p>

        <h3>4. 醫療與健康資訊</h3>
        <p>本網站所載任何醫療或健康資訊僅供參考與教育用途，不構成專業建議，亦不能取代合格醫療專業人員之意見。採取任何健康行動前，請務必諮詢專業人士。</p>

        <h3>5. 產品資訊</h3>
        <p>5.1 本網站提供之產品資訊屬一般性說明，本公司不保證產品於所有國家或地區均有供應或適用。</p>
        <p>5.2 本公司力求如實呈現產品，但實際商品外觀或包裝可能略有差異。使用或食用前請詳閱標籤與說明。</p>

        <h3>6. 免責聲明與責任限制</h3>
        <p>6.1 在法律允許之最大範圍內，本公司不對因使用本網站（包括資訊錯誤、系統中斷、未經授權存取或外部連結內容）所引致之任何損失或損害負責。</p>
        <p>6.2 本條款不排除任何依法不得排除之保證或權利。於法律許可範圍內，本公司之責任以維修、更換、重新供應或支付相應費用為限。</p>
        <p>6.3 本公司、關聯企業、製造商及供應商均不對特別、間接或衍生性損害承擔責任。使用者須自行對其行為之合法性負責。</p>
        <p>6.4 外部網站連結僅為便利提供，並不代表本公司之背書或推薦。</p>
        <p>6.5 若本公司認為您違反本條款，得限制存取並視需要通報主管機關或採取法律行動。</p>

        <h3>7. 賠償責任</h3>
        <p>因您的行為或違反本協議而導致針對本公司、關聯企業及其董事、主管、員工與代理人之任何索賠或損失，您同意承擔完全賠償責任。</p>

        <h3>8. 網站安全政策</h3>
        <p>本公司致力提供安全且具隱私保障之瀏覽體驗，並採用加密連線保護傳輸中之資料。</p>

        <h3>9. 使用資訊</h3>
        <p>本公司可能使用 Cookies、像素及類似技術以了解訪客使用情形並優化網站服務。透過此類技術取得之個人資料均依《隱私權政策》處理。</p>

        <h3>10. 聯絡我們</h3>
        <p>如對本網站或本協議有任何疑問，請透過「聯絡我們」頁面與我們聯繫。</p>
      </div>
    );
  }

  return (
    <div className="legal-copy">
      <p className="legal-kicker">AUSTRALIA GENERAL PRODUCTS PTY LTD</p>
      <h3>1. General</h3>
      <p>1.1 By accessing, browsing or otherwise using this website and our social media pages (“Website”), you accept these terms and conditions (“Agreement”).</p>
      <p>1.2 The Website is owned and operated by Australia General Products Pty Ltd (ABN 91 678 917 103). Throughout the Website and the Agreement, “we”, “us”, “our” and “AGP” refer to Australia General Products Pty Ltd.</p>
      <p>1.3 This Agreement is governed by the laws of Victoria, Australia. You submit to the exclusive jurisdiction of Victorian courts for disputes. If accessing outside Australia, you comply with local laws where applicable.</p>
      <p>1.4 We may update this Agreement at any time. Changes take effect when posted. Continued use constitutes acceptance.</p>

      <h3>2. Access and use</h3>
      <p>2.1 Use the Website only as permitted by law and this Agreement.</p>
      <p>2.2 You must not engage in activity that disrupts the Website, its servers or security; use data mining, robots or screen scraping; copy or distribute content without permission; or reproduce, modify, sell, adapt, reverse engineer, decompile or disassemble any part of the Website or its materials.</p>
      <p>2.3 We may refer fraudulent, abusive or illegal activity to the relevant authorities.</p>
      <p>2.4 We do not warrant that the Website will be available at all times and without disruption.</p>
      <p>2.5 If you provide personal information, our Privacy Policy governs how we handle it.</p>

      <h3>3. Information on this Website</h3>
      <p>3.1 Users must make their own assessment of the suitability of products, services and information. We endeavour to ensure information is current and accurate, but do not accept liability for out-of-date or inaccurate information.</p>
      <p>3.2 Australia General Products Pty Ltd owns and commercialises intellectual property relating to the marketing and production of GikBan™ branded products.</p>
      <p>3.3 We own or are licensed to use all material and intellectual property associated with the Website. Material may not be reproduced, republished, transmitted or distributed without prior written permission, except for one personal, domestic copy with proprietary notices intact.</p>
      <p>3.4 Nothing on the Website grants a licence or right to use displayed intellectual property. We reserve all rights to enforce our intellectual property rights.</p>
      <p>3.5 Communications or materials transmitted to the Website are non-confidential and may be used by AGP for lawful business purposes without further reference or payment.</p>

      <h3>4. Medical and Healthcare Information</h3>
      <p>Any medical or healthcare information is provided for information and education only. It is not specific advice or a substitute for a qualified professional. Professional advice is required before acting on health information or starting a treatment plan.</p>

      <h3>5. Product Information</h3>
      <p>5.1 Product information is general. We do not guarantee that products are available or suitable in every country or state.</p>
      <p>5.2 We endeavour to depict goods accurately, but delivered goods may differ slightly in appearance or packaging. Read labels and instructions before consumption or use.</p>

      <h3>6. Disclaimer and Liability</h3>
      <p>6.1 To the fullest extent permitted by law, we exclude liability for loss or damage connected with the Website, including errors, reliance on information, unauthorised access, interruptions, harmful code, or linked-site products and services.</p>
      <p>6.2 Nothing excludes conditions, warranties or guarantees that cannot be excluded by law. Where permitted, liability is limited to repair, replacement, resupply, or the cost of the same.</p>
      <p>6.3 We, our related bodies corporate, manufacturers and suppliers are not liable for special, incidental or consequential damages. You accept responsibility for the legality of your actions.</p>
      <p>6.4 External links are supplied for convenience and do not constitute endorsement.</p>
      <p>6.5 We may prevent access where we believe these terms have been violated and may contact authorities or take legal action regarding Website use.</p>

      <h3>7. Indemnity</h3>
      <p>You indemnify us, our related bodies corporate and our directors, officers, employees and agents against loss or liability arising from claims connected with your conduct or breach of this Agreement.</p>

      <h3>8. Website security policy</h3>
      <p>We are dedicated to providing a secure and private website experience and use encrypted connections to protect information in transit.</p>

      <h3>9. Usage Information</h3>
      <p>We may use cookies, pixels and similar technology to understand visits and improve online resources. Any personal information obtained through these technologies is used in accordance with the Privacy Policy.</p>

      <h3>10. Contacting us</h3>
      <p>For questions about this Website or Agreement, contact us through the Contact section.</p>
    </div>
  );
}

export function PrivacyContent({ lang }: { lang: Language }) {
  if (lang === "zh") {
    return (
      <div className="legal-copy">
        <p className="legal-kicker">AUSTRALIA GENERAL PRODUCTS PTY LTD · 最後更新日期：20/6/2025</p>
        <h3>1. 引言</h3>
        <p>Australia General Products Pty Ltd（「AGP」、「我們」或「本公司」）尊重您的隱私。本政策說明當您使用本網站或與本公司互動時，我們如何蒐集、使用、揭露及保護個人資料。</p>
        <h3>2. 我們蒐集的資料</h3>
        <p>我們可能會蒐集您的姓名、電子郵件、聯絡電話、地址與付款資訊等個人資料；IP 位址、瀏覽器類型、瀏覽頁面與 Cookies 等使用資料；以及您透過表單提交之內容。</p>
        <h3>3. 我們如何使用您的資料</h3>
        <p>我們使用相關資料以提供並改善產品與服務、處理訂單、回覆查詢、發送經您同意的行銷資訊，以及履行法律義務。</p>
        <h3>4. 資料揭露</h3>
        <p>我們可能會向服務供應商、依法要求之主管機關揭露資料，或於業務移轉時進行移交。我們絕不將您的個人資料出售予第三方。</p>
        <h3>5. 資料安全</h3>
        <p>我們採用 SSL 加密、安全儲存與存取控制措施。然網際網路傳輸無法保證絕對安全，因此無法承諾百分之百之安全性。</p>
        <h3>6. Cookies 與追蹤技術</h3>
        <p>Cookies 有助提升瀏覽體驗，分析工具亦可能統計匿名使用情形。您可於瀏覽器停用 Cookies，但這可能影響部分網站功能。</p>
        <h3>7. 您的權利</h3>
        <p>依據澳洲隱私法規，您有權申請查閱或更正個人資料、取消訂閱行銷訊息，並於法律允許範圍內要求刪除資料。</p>
        <h3>8. 跨境資料傳輸</h3>
        <p>若個人資料須傳輸至海外，本公司將採取適當措施，確保接收方符合澳洲適用的隱私保護標準。</p>
        <h3>9. 聯絡我們</h3>
        <p>如對隱私權有任何疑問或申請需求，請透過本網站「聯絡我們」頁面與我們聯繫。</p>
        <h3>10. 本政策之變更</h3>
        <p>本公司得定期更新本政策，修訂版本將公佈於本網站並標示新的「最後更新日期」。</p>
      </div>
    );
  }

  return (
    <div className="legal-copy">
      <p className="legal-kicker">AUSTRALIA GENERAL PRODUCTS PTY LTD · Last Updated: 20/6/2025</p>
      <h3>1. Introduction</h3>
      <p>Australia General Products Pty Ltd (“AGP,” “we,” “us,” or “our”) respects your privacy. This policy explains how we collect, use, disclose and protect personal information when you use our Website or interact with us.</p>
      <h3>2. Information We Collect</h3>
      <p>We may collect personal information such as name, email, phone number, address and payment details; usage data such as IP address, browser type, visited pages and cookies; and content submitted through forms.</p>
      <h3>3. How We Use Your Information</h3>
      <p>We use information to provide and improve products and services, process orders, respond to enquiries, send consented marketing communications and comply with legal obligations.</p>
      <h3>4. Disclosure of Information</h3>
      <p>We may share information with service providers, authorities where required by law, or as part of a business transfer. We do not sell your data to third parties.</p>
      <h3>5. Data Security</h3>
      <p>We use SSL encryption, secure storage and access controls. No internet transmission is completely secure, so absolute security cannot be guaranteed.</p>
      <h3>6. Cookies & Tracking Technologies</h3>
      <p>Cookies enhance the experience and analytics tools may measure anonymous usage. You may disable cookies in your browser, although this can affect functionality.</p>
      <h3>7. Your Rights</h3>
      <p>Under Australian privacy law, you may request access or correction, opt out of marketing and request deletion where permitted.</p>
      <h3>8. International Transfers</h3>
      <p>Where data is transferred overseas, we take steps to ensure recipients comply with applicable Australian privacy standards.</p>
      <h3>9. Contact Us</h3>
      <p>For privacy questions or requests, use the Contact section on this website.</p>
      <h3>10. Changes to This Policy</h3>
      <p>We may update this policy periodically. Changes will be posted with a revised “Last Updated” date.</p>
    </div>
  );
}
