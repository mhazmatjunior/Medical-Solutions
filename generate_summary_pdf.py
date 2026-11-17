import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

def create_logistics_pdf(output_path):
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        leftMargin=36,
        rightMargin=36,
        topMargin=36,
        bottomMargin=36
    )

    styles = getSampleStyleSheet()

    header_title = ParagraphStyle(
        'HeaderTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=colors.HexColor('#0F172A')
    )
    
    header_subtitle = ParagraphStyle(
        'HeaderSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#0369A1')
    )

    meta_text = ParagraphStyle(
        'MetaText',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor('#64748B'),
        alignment=2 # Right
    )

    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11.5,
        leading=15,
        textColor=colors.HexColor('#0F172A'),
        spaceAfter=3
    )

    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor('#334155')
    )

    callout_text = ParagraphStyle(
        'CalloutText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor('#1E293B')
    )

    table_header = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=11,
        textColor=colors.white
    )

    table_cell = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor('#1E293B')
    )

    table_cell_bold = ParagraphStyle(
        'TableCellBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor('#0F172A')
    )

    story = []

    # 1. Header Banner Table
    header_data = [
        [
            Paragraph("<b>AFRA NATIONAL CO.</b>", header_title),
            Paragraph("EXECUTIVE BRIEFING<br/><font color='#64748B'>100% Dedicated Logistics Portal</font>", meta_text)
        ],
        [
            Paragraph("Global Logistics Solutions & Multimodal Freight Infrastructure", header_subtitle),
            Paragraph("Updated: November 2026", meta_text)
        ]
    ]
    header_table = Table(header_data, colWidths=[360, 180])
    header_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(header_table)
    story.append(Spacer(1, 4))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#0284C7'), spaceBefore=2, spaceAfter=8))

    # 2. Executive Summary Callout Box
    summary_html = (
        "<b>Strategic Alignment:</b> In accordance with client instructions, <b>all medical, pharmacy, hospital, and clinical services have been completely removed</b> from the portal. The website has been fine-tuned into a <b>100% dedicated, world-class enterprise logistics portal</b> showcasing multimodal freight forwarding, licensed customs brokerage, nationwide haulage, and scalable contract warehousing."
    )
    summary_cell = [[Paragraph(summary_html, callout_text)]]
    summary_box = Table(summary_cell, colWidths=[540])
    summary_box.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F8FAFC')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#CBD5E1')),
        ('LINELEFT', (0,0), (-1,-1), 3.5, colors.HexColor('#0284C7')),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 10),
        ('RIGHTPADDING', (0,0), (-1,-1), 10),
    ]))
    story.append(summary_box)
    story.append(Spacer(1, 10))

    # 3. Comprehensive Logistics Architecture
    story.append(Paragraph("1. Core Logistics Operational Branches", section_heading))
    
    services_table_data = [
        [
            Paragraph("Operational Branch", table_header),
            Paragraph("Service Scope & Capabilities", table_header),
            Paragraph("Commercial Value to Importers/Exporters", table_header)
        ],
        [
            Paragraph("<b>Ocean Freight</b><br/><font color='#0284C7'><b>[FCL & LCL]</b></font>", table_cell_bold),
            Paragraph("Worldwide maritime shipping, standard 20ft/40ft/40ft HC containers, open-tops, flat-racks, and direct carrier contracts.", table_cell),
            Paragraph("Guaranteed liner space allocations, preferential container rates, and automated digital bill of lading.", table_cell)
        ],
        [
            Paragraph("<b>Air Freight</b><br/><font color='#0284C7'><b>[EXPRESS & CHARTER]</b></font>", table_cell_bold),
            Paragraph("Priority international air cargo, scheduled consolidations across airport hubs, dangerous goods compliance, and tarmac security.", table_cell),
            Paragraph("Rapid 24-48hr door-to-door transit for urgent commercial shipments and high-value commodities.", table_cell)
        ],
        [
            Paragraph("<b>Customs Brokerage</b><br/><font color='#0284C7'><b>[LICENSED BORDER]</b></font>", table_cell_bold),
            Paragraph("In-house licensed brokers stationed at air, sea, and border crossings. HS code classification, duty rate optimization, and import/export permits.", table_cell),
            Paragraph("99.8% on-time clearance rate. Complete elimination of port demurrage and storage penalties.", table_cell)
        ],
        [
            Paragraph("<b>Road Haulage</b><br/><font color='#0284C7'><b>[FTL & LTL]</b></font>", table_cell_bold),
            Paragraph("Scheduled domestic routes, cross-border commercial haulage, flatbeds, box trailers, and port container drayage.", table_cell),
            Paragraph("100% GPS telematics integration with real-time location visibility and delivery milestones.", table_cell)
        ],
        [
            Paragraph("<b>Contract Warehousing</b><br/><font color='#0284C7'><b>[120,000+ M²]</b></font>", table_cell_bold),
            Paragraph("Modern high-bay racked storage, ambient and cross-docking yards, pick-and-pack fulfillment, and barcode inventory management.", table_cell),
            Paragraph("Live WMS inventory portal, flexible pallet storage agreements, and 24/7 biometric security surveillance.", table_cell)
        ],
        [
            Paragraph("<b>Project Cargo</b><br/><font color='#0284C7'><b>[HEAVY LIFT]</b></font>", table_cell_bold),
            Paragraph("Engineered transport for oversized plant machinery, bridge load surveys, multi-axle hydraulic trailers, and mobile cranes.", table_cell),
            Paragraph("Up to 500-ton single lift capacity with turn-key mobilization and specialized transport escort permits.", table_cell)
        ]
    ]

    services_table = Table(services_table_data, colWidths=[120, 220, 200])
    services_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0F172A')),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#E2E8F0')),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
        ('LEFTPADDING', (0,0), (-1,-1), 5),
        ('RIGHTPADDING', (0,0), (-1,-1), 5),
        ('BACKGROUND', (0,1), (-1,1), colors.HexColor('#F8FAFC')),
        ('BACKGROUND', (0,2), (-1,2), colors.white),
        ('BACKGROUND', (0,3), (-1,3), colors.HexColor('#F8FAFC')),
        ('BACKGROUND', (0,4), (-1,4), colors.white),
        ('BACKGROUND', (0,5), (-1,5), colors.HexColor('#F8FAFC')),
        ('BACKGROUND', (0,6), (-1,6), colors.white),
    ]))
    story.append(services_table)
    story.append(Spacer(1, 8))

    # 4. User Experience & Technical Upgrades
    story.append(Paragraph("2. User Experience & Interactive Tools", section_heading))

    ux_bullets = [
        "<b>Interactive Route & Transit Estimator:</b> Functional on the homepage allowing clients to select trade corridors (East Asia, Europe, Regional Hubs) and calculate transit times, container types, and customs checklists.",
        "<b>Dedicated Freight RFP Modal:</b> Replaced all medical forms with a professional cargo quote engine capturing origin, destination, cargo volume (FCL/LCL), commodity, and target ship dates.",
        "<b>Mobile Drawer & Centered Navigation:</b> Fluid 82% side-drawer with body scroll freeze on smartphones, and mathematically centered navbar on desktop."
    ]

    ux_table_data = [[Paragraph(f"• {b}", body_style)] for b in ux_bullets]
    ux_table = Table(ux_table_data, colWidths=[540])
    ux_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 1),
        ('BOTTOMPADDING', (0,0), (-1,-1), 1),
        ('LEFTPADDING', (0,0), (-1,-1), 4),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(ux_table)
    story.append(Spacer(1, 8))

    # 5. Clean Verification Callout
    review_callout = (
        "<b>Summary Status:</b> The portal is now 100% streamlined for Afra National Co.'s logistics business. "
        "All legacy medical, ambulance, pharmacy, and clinic links have been completely removed. "
        "The site is fully responsive, lightweight, and ready for commercial client review."
    )
    review_box = Table([[Paragraph(review_callout, callout_text)]], colWidths=[540])
    review_box.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F0FDF4')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#86EFAC')),
        ('LINELEFT', (0,0), (-1,-1), 3.5, colors.HexColor('#16A34A')),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 10),
        ('RIGHTPADDING', (0,0), (-1,-1), 10),
    ]))
    story.append(review_box)

    doc.build(story)
    print("PDF generated successfully at:", output_path)

if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else 'Afra_National_Co_Logistics_Portal_Overview.pdf'
    create_logistics_pdf(out)
