export interface NavigationLink {
  label: string
  href: string
}

export interface NavigationColumn {
  title: string
  links: NavigationLink[]
}

export interface NavigationContent {
  title: string
  columns: NavigationColumn[]
}

export interface NavigationItem {
  label: string
  content: NavigationContent
}

export const navigationData: {
  primary: NavigationItem[]
} = {
  primary: [
    {
      label: "Why Databricks",
      content: {
        title: "Why Databricks",
        columns: [
          {
            title: "Discover",
            links: [
              { label: "Platform Overview", href: "/platform" },
              { label: "Unified Analytics", href: "/analytics" },
              { label: "Data Lakehouse", href: "/lakehouse" },
              { label: "Open Source", href: "/open-source" },
              { label: "Partners", href: "/partners" }
            ]
          },
          {
            title: "Customers",
            links: [
              { label: "Success Stories", href: "/success-stories" },
              { label: "Case Studies", href: "/case-studies" },
              { label: "Customer Reviews", href: "/reviews" },
              { label: "Awards", href: "/awards" }
            ]
          },
          {
            title: "Resources",
            links: [
              { label: "Blog", href: "/blog" },
              { label: "Documentation", href: "/docs" },
              { label: "Community", href: "/community" },
              { label: "Events", href: "/events" },
              { label: "Webinars", href: "/webinars" }
            ]
          },
          {
            title: "Company",
            links: [
              { label: "About Us", href: "/about" },
              { label: "Careers", href: "/careers" },
              { label: "Leadership", href: "/leadership" },
              { label: "News", href: "/news" },
              { label: "Contact", href: "/contact" }
            ]
          }
        ]
      }
    },
    {
      label: "Product",
      content: {
        title: "Product",
        columns: [
          {
            title: "Analytics",
            links: [
              { label: "SQL Analytics", href: "/sql-analytics" },
              { label: "BI & Visualization", href: "/bi" },
              { label: "Dashboards", href: "/dashboards" },
              { label: "Reporting", href: "/reporting" }
            ]
          },
          {
            title: "Machine Learning",
            links: [
              { label: "MLflow", href: "/mlflow" },
              { label: "Feature Store", href: "/feature-store" },
              { label: "Model Training", href: "/model-training" },
              { label: "Model Serving", href: "/model-serving" }
            ]
          },
          {
            title: "Data Engineering",
            links: [
              { label: "Apache Spark", href: "/spark" },
              { label: "Delta Lake", href: "/delta-lake" },
              { label: "Data Pipelines", href: "/pipelines" },
              { label: "ETL/ELT", href: "/etl" }
            ]
          },
          {
            title: "Data Governance",
            links: [
              { label: "Unity Catalog", href: "/unity-catalog" },
              { label: "Lineage", href: "/lineage" },
              { label: "Data Quality", href: "/data-quality" },
              { label: "Security", href: "/security" }
            ]
          }
        ]
      }
    },
    {
      label: "Solutions",
      content: {
        title: "Solutions",
        columns: [
          {
            title: "By Industry",
            links: [
              { label: "Financial Services", href: "/financial-services" },
              { label: "Healthcare", href: "/healthcare" },
              { label: "Retail", href: "/retail" },
              { label: "Manufacturing", href: "/manufacturing" },
              { label: "Telecommunications", href: "/telecom" }
            ]
          },
          {
            title: "By Use Case",
            links: [
              { label: "Customer 360", href: "/customer-360" },
              { label: "Supply Chain", href: "/supply-chain" },
              { label: "Fraud Detection", href: "/fraud-detection" },
              { label: "Predictive Maintenance", href: "/predictive-maintenance" },
              { label: "Personalization", href: "/personalization" }
            ]
          },
          {
            title: "By Technology",
            links: [
              { label: "Real-time Analytics", href: "/realtime-analytics" },
              { label: "GenAI & LLMs", href: "/genai" },
              { label: "Cloud Migration", href: "/cloud-migration" },
              { label: "Data Sharing", href: "/data-sharing" }
            ]
          }
        ]
      }
    },
    {
      label: "Resources",
      content: {
        title: "Resources",
        columns: [
          {
            title: "Learn",
            links: [
              { label: "Documentation", href: "/docs" },
              { label: "Tutorials", href: "/tutorials" },
              { label: "Training & Certification", href: "/training" },
              { label: "University", href: "/university" },
              { label: "Books", href: "/books" }
            ]
          },
          {
            title: "Engage",
            links: [
              { label: "Community", href: "/community" },
              { label: "Forums", href: "/forums" },
              { label: "Events", href: "/events" },
              { label: "Webinars", href: "/webinars" },
              { label: "Podcasts", href: "/podcasts" }
            ]
          },
          {
            title: "Support",
            links: [
              { label: "Help Center", href: "/help" },
              { label: "Support Portal", href: "/support" },
              { label: "Professional Services", href: "/professional-services" },
              { label: "Partners", href: "/partners" }
            ]
          }
        ]
      }
    },
    {
      label: "About",
      content: {
        title: "About",
        columns: [
          {
            title: "Company",
            links: [
              { label: "Mission", href: "/mission" },
              { label: "Leadership", href: "/leadership" },
              { label: "Board of Directors", href: "/board" },
              { label: "Investors", href: "/investors" },
              { label: "Newsroom", href: "/newsroom" }
            ]
          },
          {
            title: "Careers",
            links: [
              { label: "Open Roles", href: "/careers" },
              { label: "Life at Databricks", href: "/life" },
              { label: "Benefits", href: "/benefits" },
              { label: "University Recruiting", href: "/university" },
              { label: "Locations", href: "/locations" }
            ]
          },
          {
            title: "Contact",
            links: [
              { label: "Sales", href: "/sales" },
              { label: "Support", href: "/support" },
              { label: "Press", href: "/press" },
              { label: "Partnerships", href: "/partnerships" }
            ]
          }
        ]
      }
    }
  ]
}