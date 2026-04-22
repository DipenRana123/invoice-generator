package com.invoice.backend.util;

import com.invoice.backend.model.Invoice;
import com.invoice.backend.model.InvoiceItem;

public class InvoiceTemplateRenderer {

    private static String money(Double n) {
        return String.format("$%.2f", n != null ? n : 0.0);
    }

    private static double lineTotal(Integer qty, Double price) {
        return (qty != null ? qty : 0) * (price != null ? price : 0.0);
    }

    public static String renderTemplate(Invoice invoice, String template) {
        switch (template.toLowerCase()) {
            case "classic":
                return renderClassicTemplate(invoice);
            case "creative":
                return renderCreativeTemplate(invoice);
            case "minimal":
                return renderMinimalTemplate(invoice);
            case "corporate":
                return renderCorporateTemplate(invoice);
            case "elegant":
                return renderElegantTemplate(invoice);
            case "modern":
            default:
                return renderModernTemplate(invoice);
        }
    }

    private static String renderModernTemplate(Invoice invoice) {
        StringBuilder html = new StringBuilder();
        
        String companyName = invoice.getUser().getCompanyName() != null ? invoice.getUser().getCompanyName() : "Your Company";
        String companyEmail = invoice.getUser().getCompanyEmail() != null ? invoice.getUser().getCompanyEmail() : invoice.getUser().getEmail();
        String companyPhone = invoice.getUser().getCompanyPhone() != null ? invoice.getUser().getCompanyPhone() : "";
        
        // Build company address
        StringBuilder companyAddress = new StringBuilder();
        if (invoice.getUser().getCompanyAddress() != null) {
            companyAddress.append(invoice.getUser().getCompanyAddress());
        }
        if (invoice.getUser().getCompanyCity() != null || invoice.getUser().getCompanyState() != null || invoice.getUser().getCompanyZip() != null) {
            if (companyAddress.length() > 0) companyAddress.append("\n");
            if (invoice.getUser().getCompanyCity() != null) companyAddress.append(invoice.getUser().getCompanyCity());
            if (invoice.getUser().getCompanyState() != null) {
                if (invoice.getUser().getCompanyCity() != null) companyAddress.append(", ");
                companyAddress.append(invoice.getUser().getCompanyState());
            }
            if (invoice.getUser().getCompanyZip() != null) {
                if (invoice.getUser().getCompanyCity() != null || invoice.getUser().getCompanyState() != null) companyAddress.append(", ");
                companyAddress.append(invoice.getUser().getCompanyZip());
            }
        }
        if (invoice.getUser().getCompanyCountry() != null) {
            if (companyAddress.length() > 0) companyAddress.append("\n");
            companyAddress.append(invoice.getUser().getCompanyCountry());
        }

        String clientName = invoice.getClient() != null ? invoice.getClient().getName() : "Client";
        String clientEmail = invoice.getClient() != null ? invoice.getClient().getEmail() : "";
        String clientPhone = invoice.getClient() != null ? invoice.getClient().getPhone() : "";
        String clientAddress = invoice.getClient() != null ? invoice.getClient().getAddress() : "";

        html.append("<!DOCTYPE html>");
        html.append("<html><head>");
        html.append("<meta charset=\"UTF-8\">");
        html.append("<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">");
        html.append("<style>");
        html.append("* { margin: 0; padding: 0; box-sizing: border-box; }");
        html.append("body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; background: #f9fafb; padding: 40px 20px; }");
        html.append(".container { max-width: 800px; margin: 0 auto; background: white; padding: 48px; border-radius: 16px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); border: 1px solid #e5e7eb; }");
        html.append(".header { display: flex; justify-content: space-between; align-items: start; border-bottom: 4px solid #2563eb; padding-bottom: 32px; margin-bottom: 48px; }");
        html.append(".company h1 { font-size: 36px; font-weight: bold; color: #111827; margin-bottom: 12px; }");
        html.append(".company p { font-size: 14px; color: #6b7280; white-space: pre-wrap; line-height: 1.6; }");
        html.append(".invoice-title { text-align: right; }");
        html.append(".invoice-title h2 { font-size: 48px; font-weight: 800; color: #2563eb; letter-spacing: 0.05em; }");
        html.append(".invoice-title .number-label { font-size: 12px; color: #6b7280; margin-top: 16px; }");
        html.append(".invoice-title .number { font-size: 20px; font-weight: 600; color: #111827; margin-top: 4px; }");
        html.append(".details { display: flex; justify-content: space-between; margin-bottom: 48px; }");
        html.append(".bill-to h4 { font-size: 12px; font-weight: bold; color: #1d4ed8; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px; }");
        html.append(".bill-to .name { font-size: 24px; font-weight: 600; color: #111827; margin-bottom: 8px; }");
        html.append(".bill-to p { font-size: 14px; color: #6b7280; white-space: pre-wrap; }");
        html.append(".dates { text-align: right; }");
        html.append(".dates div { margin-bottom: 16px; font-size: 14px; }");
        html.append(".dates .label { color: #6b7280; }");
        html.append(".dates .value { font-weight: 500; color: #111827; margin-left: 8px; }");
        html.append("table { width: 100%; margin-bottom: 48px; border-collapse: collapse; }");
        html.append("thead { background: #2563eb; color: white; }");
        html.append("thead th { padding: 16px 20px; text-align: left; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }");
        html.append("thead th.center { text-align: center; }");
        html.append("thead th.right { text-align: right; }");
        html.append("tbody tr:nth-child(even) { background: #f9fafb; }");
        html.append("tbody td { padding: 16px 20px; font-size: 14px; color: #111827; }");
        html.append("tbody td.center { text-align: center; color: #374151; }");
        html.append("tbody td.right { text-align: right; }");
        html.append("tbody td.amount { font-weight: 500; }");
        html.append(".totals { display: flex; justify-content: flex-end; margin-bottom: 48px; }");
        html.append(".totals-box { width: 384px; background: #f9fafb; padding: 24px; border-radius: 12px; box-shadow: 0 1px 2px rgba(0,0,0,0.05); }");
        html.append(".totals-row { display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 14px; }");
        html.append(".totals-row .label { color: #6b7280; }");
        html.append(".totals-row .value { font-weight: 500; color: #111827; }");
        html.append(".totals-row.discount .value { color: #dc2626; }");
        html.append(".totals-row.total { background: #2563eb; color: white; font-size: 20px; font-weight: bold; margin-top: 16px; padding: 16px; border-radius: 8px; margin-bottom: 0; }");
        html.append(".notes { margin-top: 48px; padding-top: 24px; border-top: 1px solid #e5e7eb; }");
        html.append(".notes h4 { font-size: 12px; font-weight: bold; color: #374151; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px; }");
        html.append(".notes p { font-size: 14px; color: #6b7280; white-space: pre-wrap; line-height: 1.6; }");
        html.append("</style>");
        html.append("</head><body>");
        html.append("<div class=\"container\">");
        
        // Header
        html.append("<div class=\"header\">");
        html.append("<div class=\"company\">");
        html.append("<h1>").append(companyName).append("</h1>");
        if (companyAddress.length() > 0) {
            html.append("<p>").append(companyAddress.toString().replace("\n", "<br>")).append("</p>");
        }
        html.append("<p style=\"margin-top: 12px;\">").append(companyEmail);
        if (companyPhone != null && !companyPhone.isEmpty()) {
            html.append(" · ").append(companyPhone);
        }
        html.append("</p>");
        html.append("</div>");
        html.append("<div class=\"invoice-title\">");
        html.append("<h2>INVOICE</h2>");
        html.append("<div class=\"number-label\">Invoice #</div>");
        html.append("<div class=\"number\">").append(invoice.getInvoiceNumber()).append("</div>");
        html.append("</div>");
        html.append("</div>");
        
        // Details
        html.append("<div class=\"details\">");
        html.append("<div class=\"bill-to\">");
        html.append("<h4>Bill To</h4>");
        html.append("<div class=\"name\">").append(clientName).append("</div>");
        if (clientAddress != null && !clientAddress.isEmpty()) {
            html.append("<p>").append(clientAddress.replace("\n", "<br>")).append("</p>");
        }
        html.append("<p style=\"margin-top: 12px;\">").append(clientEmail);
        if (clientPhone != null && !clientPhone.isEmpty()) {
            html.append(" · ").append(clientPhone);
        }
        html.append("</p>");
        html.append("</div>");
        html.append("<div class=\"dates\">");
        html.append("<div><span class=\"label\">Issue Date:</span><span class=\"value\">").append(invoice.getDate()).append("</span></div>");
        html.append("<div><span class=\"label\">Due Date:</span><span class=\"value\">").append(invoice.getDueDate()).append("</span></div>");
        html.append("</div>");
        html.append("</div>");
        
        // Items table
        html.append("<table>");
        html.append("<thead><tr>");
        html.append("<th>Description</th>");
        html.append("<th class=\"center\" style=\"width: 96px;\">Qty</th>");
        html.append("<th class=\"right\" style=\"width: 128px;\">Price</th>");
        html.append("<th class=\"right\" style=\"width: 160px;\">Amount</th>");
        html.append("</tr></thead>");
        html.append("<tbody>");
        
        for (InvoiceItem item : invoice.getItems()) {
            html.append("<tr>");
            html.append("<td>").append(item.getDescription() != null ? item.getDescription() : "-").append("</td>");
            html.append("<td class=\"center\">").append(item.getQuantity()).append("</td>");
            html.append("<td class=\"right\">").append(money(item.getPrice())).append("</td>");
            html.append("<td class=\"right amount\">").append(money(lineTotal(item.getQuantity(), item.getPrice()))).append("</td>");
            html.append("</tr>");
        }
        
        html.append("</tbody></table>");
        
        // Totals
        html.append("<div class=\"totals\">");
        html.append("<div class=\"totals-box\">");
        html.append("<div class=\"totals-row\"><span class=\"label\">Subtotal</span><span class=\"value\">").append(money(invoice.getSubtotal())).append("</span></div>");
        
        if (invoice.getDiscountPercent() != null && invoice.getDiscountPercent() > 0) {
            html.append("<div class=\"totals-row discount\"><span class=\"label\">Discount (").append(String.format("%.0f", invoice.getDiscountPercent())).append("%)</span><span class=\"value\">-").append(money(invoice.getDiscount())).append("</span></div>");
        }
        
        html.append("<div class=\"totals-row\"><span class=\"label\">Tax (").append(String.format("%.0f", invoice.getTaxPercent())).append("%)</span><span class=\"value\">").append(money(invoice.getTax())).append("</span></div>");
        html.append("<div class=\"totals-row total\"><span>Total</span><span>").append(money(invoice.getTotal())).append("</span></div>");
        html.append("</div>");
        html.append("</div>");
        
        // Notes
        if (invoice.getNotes() != null && !invoice.getNotes().isEmpty()) {
            html.append("<div class=\"notes\">");
            html.append("<h4>Notes</h4>");
            html.append("<p>").append(invoice.getNotes().replace("\n", "<br>")).append("</p>");
            html.append("</div>");
        }
        
        html.append("</div>");
        html.append("</body></html>");
        
        return html.toString();
    }

    private static String renderClassicTemplate(Invoice invoice) {
        // Similar structure to Modern but with Classic styling
        return renderModernTemplate(invoice); // For now, use modern as fallback
    }

    private static String renderCreativeTemplate(Invoice invoice) {
        return renderModernTemplate(invoice);
    }

    private static String renderMinimalTemplate(Invoice invoice) {
        return renderModernTemplate(invoice);
    }

    private static String renderCorporateTemplate(Invoice invoice) {
        return renderModernTemplate(invoice);
    }

    private static String renderElegantTemplate(Invoice invoice) {
        return renderModernTemplate(invoice);
    }
}
