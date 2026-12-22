// The default sources: public facts only (name, publisher, ISSN or feed address, domain).
// Once the mod has run, each person keeps their own list in ~/.claude/newsletter/config.json.
export const SOURCES = [
 {
  "id": "agricultural-systems",
  "name": "Agricultural Systems",
  "domain": "Agriculture",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0308-521X"
  },
  "on": true
 },
 {
  "id": "field-crops-research",
  "name": "Field Crops Research",
  "domain": "Agriculture",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0378-4290"
  },
  "on": true
 },
 {
  "id": "food-policy",
  "name": "Food Policy",
  "domain": "Agriculture",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0306-9192"
  },
  "on": true
 },
 {
  "id": "global-food-security",
  "name": "Global Food Security",
  "domain": "Agriculture",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "2211-9124"
  },
  "on": true
 },
 {
  "id": "nature-food",
  "name": "Nature Food",
  "domain": "Agriculture",
  "publisher": "Springer Nature",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "2662-1355"
  },
  "on": true
 },
 {
  "id": "american-journal-of-agricultural-economics",
  "name": "American Journal of Agricultural Economics",
  "domain": "Agriculture",
  "publisher": "Wiley (AAEA)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0002-9092"
  },
  "on": true
 },
 {
  "id": "agricultural-economics",
  "name": "Agricultural Economics",
  "domain": "Agriculture",
  "publisher": "Wiley (IAAE)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0169-5150"
  },
  "on": true
 },
 {
  "id": "agronomy-for-sustainable-development",
  "name": "Agronomy for Sustainable Development",
  "domain": "Agriculture",
  "publisher": "Springer (INRAE)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1774-0746"
  },
  "on": true
 },
 {
  "id": "indian-journal-of-agricultural-sciences",
  "name": "Indian Journal of Agricultural Sciences",
  "domain": "Agriculture",
  "publisher": "ICAR",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0019-5022"
  },
  "on": true
 },
 {
  "id": "indian-journal-of-agricultural-economics",
  "name": "Indian Journal of Agricultural Economics",
  "domain": "Agriculture",
  "publisher": "Indian Society of Agricultural Economics",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0019-5014"
  },
  "on": true
 },
 {
  "id": "agricultural-economics-research-review",
  "name": "Agricultural Economics Research Review",
  "domain": "Agriculture",
  "publisher": "SAGE (for AERA India)",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0971-3441"
  },
  "on": true
 },
 {
  "id": "the-state-of-food-and-agriculture-sofa",
  "name": "The State of Food and Agriculture (SOFA)",
  "domain": "Agriculture",
  "publisher": "FAO",
  "kind": "Annual report",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "animal",
  "name": "Animal",
  "domain": "Livestock",
  "publisher": "Elsevier (BSAS, EAAP, INRAE)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1751-7311"
  },
  "on": true
 },
 {
  "id": "journal-of-animal-science",
  "name": "Journal of Animal Science",
  "domain": "Livestock",
  "publisher": "Oxford University Press (ASAS)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0021-8812"
  },
  "on": true
 },
 {
  "id": "journal-of-dairy-science",
  "name": "Journal of Dairy Science",
  "domain": "Livestock",
  "publisher": "Elsevier (ADSA)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0022-0302"
  },
  "on": true
 },
 {
  "id": "livestock-science",
  "name": "Livestock Science",
  "domain": "Livestock",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1871-1413"
  },
  "on": true
 },
 {
  "id": "poultry-science",
  "name": "Poultry Science",
  "domain": "Livestock",
  "publisher": "Elsevier (Poultry Science Association)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0032-5791"
  },
  "on": true
 },
 {
  "id": "animal-feed-science-and-technology",
  "name": "Animal Feed Science and Technology",
  "domain": "Livestock",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0377-8401"
  },
  "on": true
 },
 {
  "id": "tropical-animal-health-and-production",
  "name": "Tropical Animal Health and Production",
  "domain": "Livestock",
  "publisher": "Springer",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0049-4747"
  },
  "on": true
 },
 {
  "id": "preventive-veterinary-medicine",
  "name": "Preventive Veterinary Medicine",
  "domain": "Livestock",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0167-5877"
  },
  "on": true
 },
 {
  "id": "indian-journal-of-animal-sciences",
  "name": "Indian Journal of Animal Sciences",
  "domain": "Livestock",
  "publisher": "ICAR",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0367-8318"
  },
  "on": true
 },
 {
  "id": "indian-journal-of-dairy-science",
  "name": "Indian Journal of Dairy Science",
  "domain": "Livestock",
  "publisher": "Indian Dairy Association",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0019-5146"
  },
  "on": true
 },
 {
  "id": "indian-veterinary-journal",
  "name": "Indian Veterinary Journal",
  "domain": "Livestock",
  "publisher": "Indian Veterinary Association",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0019-6479"
  },
  "on": true
 },
 {
  "id": "basic-animal-husbandry-statistics",
  "name": "Basic Animal Husbandry Statistics",
  "domain": "Livestock",
  "publisher": "Dept. of Animal Husbandry & Dairying, GoI",
  "kind": "Annual report",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "journal-of-finance",
  "name": "Journal of Finance",
  "domain": "Banking",
  "publisher": "Wiley (American Finance Association)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0022-1082"
  },
  "on": true
 },
 {
  "id": "review-of-financial-studies",
  "name": "Review of Financial Studies",
  "domain": "Banking",
  "publisher": "Oxford University Press (SFS)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0893-9454"
  },
  "on": true
 },
 {
  "id": "journal-of-banking-finance",
  "name": "Journal of Banking & Finance",
  "domain": "Banking",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0378-4266"
  },
  "on": true
 },
 {
  "id": "journal-of-financial-intermediation",
  "name": "Journal of Financial Intermediation",
  "domain": "Banking",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1042-9573"
  },
  "on": true
 },
 {
  "id": "journal-of-money-credit-and-banking",
  "name": "Journal of Money, Credit and Banking",
  "domain": "Banking",
  "publisher": "Wiley",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0022-2879"
  },
  "on": true
 },
 {
  "id": "journal-of-financial-stability",
  "name": "Journal of Financial Stability",
  "domain": "Banking",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1572-3089"
  },
  "on": true
 },
 {
  "id": "bis-quarterly-review",
  "name": "BIS Quarterly Review",
  "domain": "Banking",
  "publisher": "Bank for International Settlements",
  "kind": "Policy / practitioner",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "rss",
   "url": "https://www.bis.org/doclist/all_pressrels.rss",
   "note": "news"
  },
  "on": true
 },
 {
  "id": "rbi-bulletin",
  "name": "RBI Bulletin",
  "domain": "Banking",
  "publisher": "Reserve Bank of India",
  "kind": "Policy / practitioner",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "rss",
   "url": "https://www.rbi.org.in/Bulletin_rss.xml"
  },
  "on": true
 },
 {
  "id": "report-on-trend-and-progress-of-banking-in-india",
  "name": "Report on Trend and Progress of Banking in India",
  "domain": "Banking",
  "publisher": "Reserve Bank of India",
  "kind": "Annual report",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "rss",
   "url": "https://www.rbi.org.in/Publication_rss.xml",
   "note": "news"
  },
  "on": true
 },
 {
  "id": "financial-stability-report",
  "name": "Financial Stability Report",
  "domain": "Banking",
  "publisher": "Reserve Bank of India",
  "kind": "Half-yearly report",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "prajnan-journal-of-banking-and-financial-managem",
  "name": "Prajnan: Journal of Banking and Financial Management",
  "domain": "Banking",
  "publisher": "SAGE (for NIBM)",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0970-8448"
  },
  "on": true
 },
 {
  "id": "bank-quest",
  "name": "Bank Quest",
  "domain": "Banking",
  "publisher": "Indian Institute of Banking & Finance (IIBF)",
  "kind": "Practitioner journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "journal-of-risk-and-insurance",
  "name": "Journal of Risk and Insurance",
  "domain": "Insurance",
  "publisher": "Wiley (ARIA)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0022-4367"
  },
  "on": true
 },
 {
  "id": "the-geneva-papers-on-risk-and-insurance-issues-a",
  "name": "The Geneva Papers on Risk and Insurance – Issues and Practice",
  "domain": "Insurance",
  "publisher": "Palgrave Macmillan (Geneva Association)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1018-5895"
  },
  "on": true
 },
 {
  "id": "the-geneva-risk-and-insurance-review",
  "name": "The Geneva Risk and Insurance Review",
  "domain": "Insurance",
  "publisher": "Palgrave Macmillan (Geneva Association)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1554-964X"
  },
  "on": true
 },
 {
  "id": "insurance-mathematics-and-economics",
  "name": "Insurance: Mathematics and Economics",
  "domain": "Insurance",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0167-6687"
  },
  "on": true
 },
 {
  "id": "astin-bulletin",
  "name": "ASTIN Bulletin",
  "domain": "Insurance",
  "publisher": "Cambridge University Press (International Actuarial Association)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0515-0361"
  },
  "on": true
 },
 {
  "id": "north-american-actuarial-journal",
  "name": "North American Actuarial Journal",
  "domain": "Insurance",
  "publisher": "Taylor & Francis (Society of Actuaries)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1092-0277"
  },
  "on": true
 },
 {
  "id": "risk-management-and-insurance-review",
  "name": "Risk Management and Insurance Review",
  "domain": "Insurance",
  "publisher": "Wiley (ARIA)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1098-1616"
  },
  "on": true
 },
 {
  "id": "journal-of-insurance-regulation",
  "name": "Journal of Insurance Regulation",
  "domain": "Insurance",
  "publisher": "NAIC",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0736-248X"
  },
  "on": true
 },
 {
  "id": "sigma",
  "name": "sigma",
  "domain": "Insurance",
  "publisher": "Swiss Re Institute",
  "kind": "Practitioner report",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "irdai-annual-report",
  "name": "IRDAI Annual Report",
  "domain": "Insurance",
  "publisher": "IRDAI",
  "kind": "Annual report",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "journal-of-insurance-institute-of-india",
  "name": "Journal of Insurance Institute of India",
  "domain": "Insurance",
  "publisher": "Insurance Institute of India",
  "kind": "Practitioner journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "the-actuary-india",
  "name": "The Actuary India",
  "domain": "Insurance",
  "publisher": "Institute of Actuaries of India",
  "kind": "Practitioner magazine",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "nature-energy",
  "name": "Nature Energy",
  "domain": "Energy",
  "publisher": "Springer Nature",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "2058-7546"
  },
  "on": true
 },
 {
  "id": "joule",
  "name": "Joule",
  "domain": "Energy",
  "publisher": "Cell Press",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "2542-4351"
  },
  "on": true
 },
 {
  "id": "energy-policy",
  "name": "Energy Policy",
  "domain": "Energy",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0301-4215"
  },
  "on": true
 },
 {
  "id": "energy-economics",
  "name": "Energy Economics",
  "domain": "Energy",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0140-9883"
  },
  "on": true
 },
 {
  "id": "the-energy-journal",
  "name": "The Energy Journal",
  "domain": "Energy",
  "publisher": "SAGE (IAEE)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0195-6574"
  },
  "on": true
 },
 {
  "id": "applied-energy",
  "name": "Applied Energy",
  "domain": "Energy",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0306-2619"
  },
  "on": true
 },
 {
  "id": "renewable-and-sustainable-energy-reviews",
  "name": "Renewable and Sustainable Energy Reviews",
  "domain": "Energy",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1364-0321"
  },
  "on": true
 },
 {
  "id": "renewable-energy",
  "name": "Renewable Energy",
  "domain": "Energy",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0960-1481"
  },
  "on": true
 },
 {
  "id": "ieee-transactions-on-power-systems",
  "name": "IEEE Transactions on Power Systems",
  "domain": "Energy",
  "publisher": "IEEE (Power & Energy Society)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0885-8950"
  },
  "on": true
 },
 {
  "id": "ieee-transactions-on-sustainable-energy",
  "name": "IEEE Transactions on Sustainable Energy",
  "domain": "Energy",
  "publisher": "IEEE",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1949-3029"
  },
  "on": true
 },
 {
  "id": "the-electricity-journal",
  "name": "The Electricity Journal",
  "domain": "Energy",
  "publisher": "Elsevier",
  "kind": "Practitioner journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1040-6190"
  },
  "on": true
 },
 {
  "id": "energy-for-sustainable-development",
  "name": "Energy for Sustainable Development",
  "domain": "Energy",
  "publisher": "Elsevier (International Energy Initiative)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0973-0826"
  },
  "on": true
 },
 {
  "id": "world-energy-outlook",
  "name": "World Energy Outlook",
  "domain": "Energy",
  "publisher": "International Energy Agency",
  "kind": "Annual report",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "akshay-urja",
  "name": "Akshay Urja",
  "domain": "Energy",
  "publisher": "TERI for MNRE",
  "kind": "Practitioner magazine",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "marine-policy",
  "name": "Marine Policy",
  "domain": "Marine",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0308-597X"
  },
  "on": true
 },
 {
  "id": "ocean-coastal-management",
  "name": "Ocean & Coastal Management",
  "domain": "Marine",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0964-5691"
  },
  "on": true
 },
 {
  "id": "maritime-policy-management",
  "name": "Maritime Policy & Management",
  "domain": "Marine",
  "publisher": "Taylor & Francis",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0308-8839"
  },
  "on": true
 },
 {
  "id": "maritime-economics-logistics",
  "name": "Maritime Economics & Logistics",
  "domain": "Marine",
  "publisher": "Palgrave Macmillan",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1479-2931"
  },
  "on": true
 },
 {
  "id": "ocean-engineering",
  "name": "Ocean Engineering",
  "domain": "Marine",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0029-8018"
  },
  "on": true
 },
 {
  "id": "marine-pollution-bulletin",
  "name": "Marine Pollution Bulletin",
  "domain": "Marine",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0025-326X"
  },
  "on": true
 },
 {
  "id": "ices-journal-of-marine-science",
  "name": "ICES Journal of Marine Science",
  "domain": "Marine",
  "publisher": "Oxford University Press (ICES)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1054-3139"
  },
  "on": true
 },
 {
  "id": "fish-and-fisheries",
  "name": "Fish and Fisheries",
  "domain": "Marine",
  "publisher": "Wiley",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1467-2960"
  },
  "on": true
 },
 {
  "id": "the-journal-of-navigation",
  "name": "The Journal of Navigation",
  "domain": "Marine",
  "publisher": "Cambridge University Press (Royal Institute of Navigation)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0373-4633"
  },
  "on": true
 },
 {
  "id": "review-of-maritime-transport",
  "name": "Review of Maritime Transport",
  "domain": "Marine",
  "publisher": "UNCTAD",
  "kind": "Annual report",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "lloyd-s-list",
  "name": "Lloyd's List",
  "domain": "Marine",
  "publisher": "Lloyd's List Intelligence",
  "kind": "Trade publication",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "maritime-affairs-journal-of-the-national-maritim",
  "name": "Maritime Affairs: Journal of the National Maritime Foundation of India",
  "domain": "Marine",
  "publisher": "National Maritime Foundation (self-published since 2023)",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "rss",
   "url": "https://maritimeindia.org/feed/",
   "note": "news"
  },
  "on": true
 },
 {
  "id": "indian-journal-of-geo-marine-sciences",
  "name": "Indian Journal of Geo-Marine Sciences",
  "domain": "Marine",
  "publisher": "CSIR-NIScPR",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "2582-6506"
  },
  "on": true
 },
 {
  "id": "international-security",
  "name": "International Security",
  "domain": "Defence",
  "publisher": "MIT Press (Belfer Center)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0162-2889"
  },
  "on": true
 },
 {
  "id": "journal-of-strategic-studies",
  "name": "Journal of Strategic Studies",
  "domain": "Defence",
  "publisher": "Taylor & Francis",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0140-2390"
  },
  "on": true
 },
 {
  "id": "survival-global-politics-and-strategy",
  "name": "Survival: Global Politics and Strategy",
  "domain": "Defence",
  "publisher": "IISS / Taylor & Francis",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0039-6338"
  },
  "on": true
 },
 {
  "id": "security-studies",
  "name": "Security Studies",
  "domain": "Defence",
  "publisher": "Taylor & Francis",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0963-6412"
  },
  "on": true
 },
 {
  "id": "defence-and-peace-economics",
  "name": "Defence and Peace Economics",
  "domain": "Defence",
  "publisher": "Taylor & Francis",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1024-2694"
  },
  "on": true
 },
 {
  "id": "contemporary-security-policy",
  "name": "Contemporary Security Policy",
  "domain": "Defence",
  "publisher": "Taylor & Francis",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1352-3260"
  },
  "on": true
 },
 {
  "id": "the-military-balance",
  "name": "The Military Balance",
  "domain": "Defence",
  "publisher": "IISS",
  "kind": "Annual reference",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "sipri-yearbook",
  "name": "SIPRI Yearbook",
  "domain": "Defence",
  "publisher": "SIPRI / Oxford University Press",
  "kind": "Annual reference",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "rss",
   "url": "https://www.sipri.org/rss/combined.xml",
   "note": "news"
  },
  "on": true
 },
 {
  "id": "strategic-analysis",
  "name": "Strategic Analysis",
  "domain": "Defence",
  "publisher": "MP-IDSA / Taylor & Francis",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0970-0161"
  },
  "on": true
 },
 {
  "id": "journal-of-defence-studies",
  "name": "Journal of Defence Studies",
  "domain": "Defence",
  "publisher": "MP-IDSA",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "claws-journal",
  "name": "CLAWS Journal",
  "domain": "Defence",
  "publisher": "Centre for Land Warfare Studies",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "journal-of-the-united-service-institution-of-ind",
  "name": "Journal of the United Service Institution of India",
  "domain": "Defence",
  "publisher": "USI of India",
  "kind": "Practitioner journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "defence-science-journal",
  "name": "Defence Science Journal",
  "domain": "Defence",
  "publisher": "DRDO (DESIDOC)",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0011-748X"
  },
  "on": true
 },
 {
  "id": "indian-defence-review",
  "name": "Indian Defence Review",
  "domain": "Defence",
  "publisher": "Lancer Publishers",
  "kind": "Practitioner magazine",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "rss",
   "url": "https://www.indiandefencereview.com/feed/"
  },
  "on": false
 },
 {
  "id": "transportation-research-part-a-policy-and-practi",
  "name": "Transportation Research Part A: Policy and Practice",
  "domain": "Mobility & Transportation",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0965-8564"
  },
  "on": true
 },
 {
  "id": "transportation-research-part-c-emerging-technolo",
  "name": "Transportation Research Part C: Emerging Technologies",
  "domain": "Mobility & Transportation",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0968-090X"
  },
  "on": true
 },
 {
  "id": "transportation-research-part-d-transport-and-env",
  "name": "Transportation Research Part D: Transport and Environment",
  "domain": "Mobility & Transportation",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1361-9209"
  },
  "on": true
 },
 {
  "id": "transport-policy",
  "name": "Transport Policy",
  "domain": "Mobility & Transportation",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0967-070X"
  },
  "on": true
 },
 {
  "id": "transport-reviews",
  "name": "Transport Reviews",
  "domain": "Mobility & Transportation",
  "publisher": "Taylor & Francis",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0144-1647"
  },
  "on": true
 },
 {
  "id": "transportation",
  "name": "Transportation",
  "domain": "Mobility & Transportation",
  "publisher": "Springer",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0049-4488"
  },
  "on": true
 },
 {
  "id": "journal-of-transport-geography",
  "name": "Journal of Transport Geography",
  "domain": "Mobility & Transportation",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0966-6923"
  },
  "on": true
 },
 {
  "id": "research-in-transportation-economics",
  "name": "Research in Transportation Economics",
  "domain": "Mobility & Transportation",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0739-8859"
  },
  "on": true
 },
 {
  "id": "journal-of-transport-and-land-use",
  "name": "Journal of Transport and Land Use",
  "domain": "Mobility & Transportation",
  "publisher": "University of Minnesota",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1938-7849"
  },
  "on": true
 },
 {
  "id": "case-studies-on-transport-policy",
  "name": "Case Studies on Transport Policy",
  "domain": "Mobility & Transportation",
  "publisher": "Elsevier (WCTRS)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "2213-624X"
  },
  "on": true
 },
 {
  "id": "transportation-research-record",
  "name": "Transportation Research Record",
  "domain": "Mobility & Transportation",
  "publisher": "SAGE (Transportation Research Board)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0361-1981"
  },
  "on": true
 },
 {
  "id": "itf-transport-outlook",
  "name": "ITF Transport Outlook",
  "domain": "Mobility & Transportation",
  "publisher": "International Transport Forum (OECD)",
  "kind": "Report",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "indian-highways",
  "name": "Indian Highways",
  "domain": "Mobility & Transportation",
  "publisher": "Indian Roads Congress",
  "kind": "Practitioner journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "journal-of-the-indian-roads-congress",
  "name": "Journal of the Indian Roads Congress",
  "domain": "Mobility & Transportation",
  "publisher": "Indian Roads Congress",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "nature-climate-change",
  "name": "Nature Climate Change",
  "domain": "Climate Change",
  "publisher": "Springer Nature",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1758-678X"
  },
  "on": true
 },
 {
  "id": "global-environmental-change",
  "name": "Global Environmental Change",
  "domain": "Climate Change",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0959-3780"
  },
  "on": true
 },
 {
  "id": "climatic-change",
  "name": "Climatic Change",
  "domain": "Climate Change",
  "publisher": "Springer",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0165-0009"
  },
  "on": true
 },
 {
  "id": "climate-policy",
  "name": "Climate Policy",
  "domain": "Climate Change",
  "publisher": "Taylor & Francis",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1469-3062"
  },
  "on": true
 },
 {
  "id": "wires-climate-change",
  "name": "WIREs Climate Change",
  "domain": "Climate Change",
  "publisher": "Wiley",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1757-7780"
  },
  "on": true
 },
 {
  "id": "environmental-research-letters",
  "name": "Environmental Research Letters",
  "domain": "Climate Change",
  "publisher": "IOP Publishing",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1748-9326"
  },
  "on": true
 },
 {
  "id": "climate-and-development",
  "name": "Climate and Development",
  "domain": "Climate Change",
  "publisher": "Taylor & Francis",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1756-5529"
  },
  "on": true
 },
 {
  "id": "climate-risk-management",
  "name": "Climate Risk Management",
  "domain": "Climate Change",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "2212-0963"
  },
  "on": true
 },
 {
  "id": "mitigation-and-adaptation-strategies-for-global-",
  "name": "Mitigation and Adaptation Strategies for Global Change",
  "domain": "Climate Change",
  "publisher": "Springer",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1381-2386"
  },
  "on": true
 },
 {
  "id": "journal-of-climate",
  "name": "Journal of Climate",
  "domain": "Climate Change",
  "publisher": "American Meteorological Society",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0894-8755"
  },
  "on": true
 },
 {
  "id": "ipcc-assessment-reports",
  "name": "IPCC Assessment Reports",
  "domain": "Climate Change",
  "publisher": "IPCC",
  "kind": "Assessment report",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "rss",
   "url": "https://www.ipcc.ch/feed/",
   "note": "news"
  },
  "on": true
 },
 {
  "id": "emissions-gap-report",
  "name": "Emissions Gap Report",
  "domain": "Climate Change",
  "publisher": "UNEP",
  "kind": "Annual report",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "mausam",
  "name": "Mausam",
  "domain": "Climate Change",
  "publisher": "India Meteorological Department",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0252-9416"
  },
  "on": true
 },
 {
  "id": "current-science",
  "name": "Current Science",
  "domain": "Climate Change",
  "publisher": "Current Science Association (with Indian Academy of Sciences)",
  "kind": "Academic journal",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0011-3891"
  },
  "on": true
 },
 {
  "id": "journal-of-climate-finance",
  "name": "Journal of Climate Finance",
  "domain": "Climate Finance",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "2949-7280"
  },
  "on": true
 },
 {
  "id": "journal-of-sustainable-finance-investment",
  "name": "Journal of Sustainable Finance & Investment",
  "domain": "Climate Finance",
  "publisher": "Taylor & Francis",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "2043-0795"
  },
  "on": true
 },
 {
  "id": "climate-change-economics",
  "name": "Climate Change Economics",
  "domain": "Climate Finance",
  "publisher": "World Scientific",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "2010-0078"
  },
  "on": true
 },
 {
  "id": "journal-of-environmental-economics-and-managemen",
  "name": "Journal of Environmental Economics and Management",
  "domain": "Climate Finance",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0095-0696"
  },
  "on": true
 },
 {
  "id": "environmental-and-resource-economics",
  "name": "Environmental and Resource Economics",
  "domain": "Climate Finance",
  "publisher": "Springer (EAERE)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0924-6460"
  },
  "on": true
 },
 {
  "id": "ecological-economics",
  "name": "Ecological Economics",
  "domain": "Climate Finance",
  "publisher": "Elsevier",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "0921-8009"
  },
  "on": true
 },
 {
  "id": "review-of-environmental-economics-and-policy",
  "name": "Review of Environmental Economics and Policy",
  "domain": "Climate Finance",
  "publisher": "University of Chicago Press (AERE)",
  "kind": "Academic journal",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "crossref",
   "issn": "1750-6816"
  },
  "on": true
 },
 {
  "id": "global-landscape-of-climate-finance",
  "name": "Global Landscape of Climate Finance",
  "domain": "Climate Finance",
  "publisher": "Climate Policy Initiative",
  "kind": "Report",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": {
   "type": "rss",
   "url": "https://www.climatepolicyinitiative.org/feed/",
   "note": "news"
  },
  "on": true
 },
 {
  "id": "ngfs-publications-and-climate-scenarios",
  "name": "NGFS publications and climate scenarios",
  "domain": "Climate Finance",
  "publisher": "Network for Greening the Financial System",
  "kind": "Policy / practitioner",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "climate-finance-provided-and-mobilised-by-develo",
  "name": "Climate Finance Provided and Mobilised by Developed Countries",
  "domain": "Climate Finance",
  "publisher": "OECD",
  "kind": "Report",
  "origin": "International",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 },
 {
  "id": "report-on-currency-and-finance-2022-23",
  "name": "Report on Currency and Finance 2022-23",
  "domain": "Climate Finance",
  "publisher": "Reserve Bank of India",
  "kind": "Report",
  "origin": "India",
  "focus": "",
  "status": "listed",
  "feed": null,
  "on": true
 }
]
