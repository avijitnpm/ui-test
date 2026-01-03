import { Button } from "@workspace/ui/components/button"
import { ArrowRight, BarChart3, Database, Shield, Zap } from "lucide-react"

export default function Page() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              The Data and AI Platform
              <br />
              <span className="text-[var(--brand-primary)]">for the Data Era</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
              Unify data analytics, AI, and machine learning on one platform. 
              Build, deploy, and share data products at scale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="bg-[var(--brand-primary)] hover:bg-[var(--brand-primary)]/90 text-white px-8"
              >
                Try Databricks Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-gray-300 hover:border-gray-400 px-8"
              >
                Request a Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to accelerate data and AI
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From data engineering to machine learning, our platform provides the tools 
              and capabilities to transform your data into actionable insights.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Database className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Data Lakehouse</h3>
              <p className="text-gray-600">
                Combine data warehouse reliability with data lake flexibility and low cost.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Unified Analytics</h3>
              <p className="text-gray-600">
                Collaborate on data, analytics, and AI projects in one shared environment.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Business Intelligence</h3>
              <p className="text-gray-600">
                Power your BI and visualization tools with a fast query engine.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Governance & Security</h3>
              <p className="text-gray-600">
                Enterprise-grade security and governance for all your data and AI assets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[var(--brand-primary)] to-[#B91C1C] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to unlock the power of your data?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of companies using Databricks to accelerate their data and AI initiatives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-[var(--brand-primary)] hover:bg-gray-100 px-8"
            >
              Start Free Trial
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-[var(--brand-primary)] px-8"
            >
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Content for Testing Search */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Explore Our Platform</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Getting Started</h3>
              <p className="text-gray-600 mb-4">
                Learn the basics of the Databricks platform and set up your first workspace.
              </p>
              <a href="/docs/getting-started" className="text-[var(--brand-primary)] hover:underline font-medium">
                Read Documentation →
              </a>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">SQL Analytics</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive guide to SQL Analytics for business intelligence and data exploration.
              </p>
              <a href="/product/sql-analytics" className="text-[var(--brand-primary)] hover:underline font-medium">
                Explore Product →
              </a>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Machine Learning</h3>
              <p className="text-gray-600 mb-4">
                Track experiments, package models, and deploy them with MLflow integration.
              </p>
              <a href="/ml/mlflow" className="text-[var(--brand-primary)] hover:underline font-medium">
                Learn MLflow →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
