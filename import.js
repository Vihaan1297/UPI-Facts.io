import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class UpiFactsServlet extends HttpServlet {
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
    throws ServletException, IOException {
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        out.println("<!DOCTYPE html><html lang=\"en\">"
        + "<head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\">"
        + "<title>UPI Facts India Never Knew</title>"
        + "<link href=\"https://fonts.googleapis.com/css2?family=Montserrat:wght@700;400&display=swap\" rel=\"stylesheet\">"
        + "<style>"
        + "body{font-family:'Montserrat',Arial,sans-serif;background:#fff8e1;color:#212121;margin:0;padding:0;}"
        + "header{background:linear-gradient(90deg,#ff9800,#1976d2);color:#fff;padding:60px 20px 40px 20px;text-align:center;}"
        + "header h1{font-size:2.6rem;margin:0 0 12px 0;letter-spacing:1px;}"
        + "header p{font-size:1.25rem;margin:0;letter-spacing:.5px;opacity:.96;}"
        + ".facts-section{max-width:950px;margin:40px auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:32px;padding:0 20px;}"
        + ".fact-card{background:#fff;border-radius:16px;box-shadow:0 4px 20px rgba(0,0,0,0.09);padding:32px 22px 24px 22px;text-align:center;transition:transform .18s,box-shadow .18s;cursor:pointer;position:relative;overflow:hidden;border:2px solid #1976d2;}"
        + ".fact-card:hover{transform:translateY(-10px) scale(1.03);box-shadow:0 10px 32px rgba(25,118,210,0.13);border-color:#ff9800;}"
        + ".fact-card .emoji{font-size:2.2rem;margin-bottom:12px;}"
        + ".fact-card .fact-title{font-weight:700;font-size:1.17rem;margin-bottom:10px;color:#1976d2;}"
        + ".fact-card .fact-detail{font-size:1.03rem;color:#333;opacity:.98;}"
        + "footer{text-align:center;padding:32px 10px 16px 10px;font-size:1rem;color:#555;background:#f5f5f5;margin-top:40px;}"
        + "@media(max-width:600px){header h1{font-size:1.55rem;}.fact-card{padding:20px 9px 16px 9px;}.facts-section{gap:18px;}}"
        + "</style></head><body>"
        + "<header><h1>UPI Facts 99% Indians Don’t Know!</h1>"
        + "<p>Discover surprising, hidden and amazing facts about India’s Unified Payments Interface you’ve never heard before.</p></header>"
        + "<main><section class=\"facts-section\" id=\"facts\">"
        + "<div class=\"fact-card\"><div class=\"emoji\">💡</div><div class=\"fact-title\">UPI Works 24x7, Even on Holidays!</div><div class=\"fact-detail\">While NEFT &amp; RTGS have banking hours, UPI never sleeps — you can send money 24/7, 365 days a year, including public holidays.</div></div>"
        + "<div class=\"fact-card\"><div class=\"emoji\">🌍</div><div class=\"fact-title\">UPI Goes Global</div><div class=\"fact-detail\">UPI is now accepted in countries like Singapore, UAE, Nepal, Bhutan, Sri Lanka, and France, making cross-border payments easier for Indians.</div></div>"
        + "<div class=\"fact-card\"><div class=\"emoji\">🔒</div><div class=\"fact-title\">UPI Is More Secure Than Card Payments</div><div class=\"fact-detail\">UPI uses two-factor authentication (your device + UPI PIN), so your card and account details are never shared with merchants.</div></div>"
        + "<div class=\"fact-card\"><div class=\"emoji\">🚀</div><div class=\"fact-title\">UPI Handles Over 10 Billion Transactions Monthly</div><div class=\"fact-detail\">As of 2024, UPI processes more transactions every month than all credit &amp; debit cards in India combined.</div></div>"
        + "<div class=\"fact-card\"><div class=\"emoji\">🆓</div><div class=\"fact-title\">No Charges for Most UPI Transfers</div><div class=\"fact-detail\">Sending money via UPI between banks is free for most users. Even merchants often pay zero MDR (Merchant Discount Rate) for UPI Lite.</div></div>"
        + "<div class=\"fact-card\"><div class=\"emoji\">👨‍💻</div><div class=\"fact-title\">UPI Is Open to All — No App Restriction</div><div class=\"fact-detail\">You can use any UPI-enabled app (PhonePe, GPay, Paytm, etc.) to pay any UPI address — it’s fully interoperable!</div></div>"
        + "<div class=\"fact-card\"><div class=\"emoji\">⚡</div><div class=\"fact-title\">Instant Refunds</div><div class=\"fact-detail\">Failed UPI transactions are usually reversed instantly or within minutes; no more waiting for days for your refund.</div></div>"
        + "<div class=\"fact-card\"><div class=\"emoji\">🔗</div><div class=\"fact-title\">UPI Can Be Linked to Credit Cards</div><div class=\"fact-detail\">You can now link RuPay credit cards with UPI and pay at shops using your credit limit, not just your bank balance.</div></div>"
        + "<div class=\"fact-card\"><div class=\"emoji\">🎁</div><div class=\"fact-title\">Send Gifts via UPI</div><div class=\"fact-detail\">Some UPI apps allow you to send money as a gift with custom messages and wrapping — perfect for birthdays or festivals!</div></div>"
        + "<div class=\"fact-card\"><div class=\"emoji\">🕵️‍♂️</div><div class=\"fact-title\">UPI IDs Hide Your Bank Details</div><div class=\"fact-detail\">When you pay with UPI, your bank account number is never revealed — only your UPI ID is shared.</div></div>"
        + "</section></main>"
        + "<footer>Made with &#10084;&#65039; for India | <a href=\"#facts\" style=\"color:#1976d2;text-decoration:underline;\">Discover More UPI Facts</a></footer>"
        + "</body></html>");
    }
}