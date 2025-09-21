import React, { useState, useRef } from 'react';
import { ChevronRightIcon, ChevronLeftIcon, DocumentArrowUpIcon, CheckCircleIcon, ArrowDownTrayIcon, BuildingOfficeIcon, GlobeAltIcon, ChartBarIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

const TaxWizard = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    businessType: '',
    companyName: '',
    uploadedFile: null,
    selectedCountry: '',
    analysis: null
  });
  
  const fileInputRef = useRef(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const steps = [
    { id: 1, title: 'Business Entity', icon: BuildingOfficeIcon },
    { id: 2, title: 'Upload Statements', icon: DocumentArrowUpIcon },
    { id: 3, title: 'Country Selection', icon: GlobeAltIcon },
    { id: 4, title: 'Analysis & Tax', icon: ChartBarIcon },
    { id: 5, title: 'Export Report', icon: DocumentTextIcon }
  ];

  const businessTypes = [
    'Sole Proprietorship',
    'Limited Company',
    'Partnership',
    'Corporation',
    'LLC',
    'Non-Profit'
  ];

  const countries = [
    { code: 'TR', name: 'Turkey', flag: '🇹🇷', taxRate: 20 },
    { code: 'UK', name: 'United Kingdom', flag: '🇬🇧', taxRate: 19 }
  ];

  // Mock analysis data
  const mockAnalysis = {
    totalTransactions: 245,
    totalIncome: 125000,
    totalExpenses: 45000,
    netProfit: 80000,
    categories: [
      { name: 'Sales Revenue', amount: 125000, type: 'income', percentage: 100 },
      { name: 'Office Supplies', amount: 8500, type: 'expense', percentage: 18.9 },
      { name: 'Marketing', amount: 12000, type: 'expense', percentage: 26.7 },
      { name: 'Software Subscriptions', amount: 6500, type: 'expense', percentage: 14.4 },
      { name: 'Travel & Meals', amount: 9000, type: 'expense', percentage: 20 },
      { name: 'Professional Services', amount: 9000, type: 'expense', percentage: 20 }
    ]
  };

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
      
      // Trigger analysis when moving to step 4
      if (currentStep === 3) {
        setIsAnalyzing(true);
        setTimeout(() => {
          setFormData(prev => ({ ...prev, analysis: mockAnalysis }));
          setIsAnalyzing(false);
        }, 2000);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setFormData(prev => ({ ...prev, uploadedFile: file }));
    }
  };

  const calculateTax = () => {
    const country = countries.find(c => c.code === formData.selectedCountry);
    const taxRate = country?.taxRate || 20;
    const netProfit = formData.analysis?.netProfit || 0;
    return (netProfit * taxRate) / 100;
  };

  const downloadReport = () => {
    // Mock PDF generation
    const reportData = {
      company: formData.companyName,
      businessType: formData.businessType,
      country: formData.selectedCountry,
      analysis: formData.analysis,
      tax: calculateTax()
    };
    
    // In real implementation, this would generate and download a PDF
    console.log('Downloading report:', reportData);
    alert('Tax Report downloaded successfully!');
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.businessType && formData.companyName.trim();
      case 2:
        return formData.uploadedFile;
      case 3:
        return formData.selectedCountry;
      case 4:
        return formData.analysis;
      case 5:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Tax Calculation Wizard</h1>
          <p className="text-lg text-gray-600">Streamline your business tax calculations in 5 simple steps</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                    isCompleted 
                      ? 'bg-green-500 border-green-500 text-white' 
                      : isActive 
                        ? 'bg-blue-500 border-blue-500 text-white' 
                        : 'bg-white border-gray-300 text-gray-400'
                  }`}>
                    {isCompleted ? (
                      <CheckCircleIcon className="w-6 h-6" />
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                  </div>
                  <div className="ml-3 hidden sm:block">
                    <p className={`text-sm font-medium ${isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-500'}`}>
                      Step {step.id}
                    </p>
                    <p className={`text-xs ${isActive ? 'text-blue-500' : isCompleted ? 'text-green-500' : 'text-gray-400'}`}>
                      {step.title}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <ChevronRightIcon className="w-5 h-5 text-gray-400 mx-4" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8 min-h-[500px]">
          <div className="transition-all duration-500 ease-in-out">
            
            {/* Step 1: Business Entity */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-fade-in">
                <div className="text-center mb-8">
                  <BuildingOfficeIcon className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Business Entity Information</h2>
                  <p className="text-gray-600">Tell us about your business to get started</p>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Business Type</label>
                    <select
                      value={formData.businessType}
                      onChange={(e) => setFormData(prev => ({ ...prev, businessType: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    >
                      <option value="">Select your business type...</option>
                      {businessTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                    <input
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => setFormData(prev => ({ ...prev, companyName: e.target.value }))}
                      placeholder="Enter your company name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Upload Bank Statements */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-fade-in">
                <div className="text-center mb-8">
                  <DocumentArrowUpIcon className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Upload Bank Statements</h2>
                  <p className="text-gray-600">Upload your PDF bank statements for analysis</p>
                </div>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors duration-200">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  
                  {formData.uploadedFile ? (
                    <div className="space-y-4">
                      <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto" />
                      <div>
                        <p className="text-lg font-medium text-gray-900">{formData.uploadedFile.name}</p>
                        <p className="text-sm text-gray-500">
                          {(formData.uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="text-blue-500 hover:text-blue-600 font-medium"
                      >
                        Upload different file
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <DocumentArrowUpIcon className="w-16 h-16 text-gray-400 mx-auto" />
                      <div>
                        <p className="text-lg font-medium text-gray-900 mb-2">Drop your PDF here or click to upload</p>
                        <p className="text-sm text-gray-500">PDF files only, up to 10MB</p>
                      </div>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                      >
                        Choose File
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Country Selection */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-fade-in">
                <div className="text-center mb-8">
                  <GlobeAltIcon className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Select Tax Jurisdiction</h2>
                  <p className="text-gray-600">Choose your country for accurate tax calculations</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {countries.map(country => (
                    <button
                      key={country.code}
                      onClick={() => setFormData(prev => ({ ...prev, selectedCountry: country.code }))}
                      className={`p-6 border-2 rounded-xl transition-all duration-200 ${
                        formData.selectedCountry === country.code
                          ? 'border-blue-500 bg-blue-50 shadow-lg'
                          : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-4xl mb-3">{country.flag}</div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{country.name}</h3>
                        <p className="text-sm text-gray-600">Corporate Tax Rate: {country.taxRate}%</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Analysis */}
            {currentStep === 4 && (
              <div className="space-y-6 animate-fade-in">
                <div className="text-center mb-8">
                  <ChartBarIcon className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Transaction Analysis & Tax Calculation</h2>
                  <p className="text-gray-600">AI-powered categorization and tax computation</p>
                </div>
                
                {isAnalyzing ? (
                  <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
                    <p className="text-lg text-gray-600">Analyzing your transactions...</p>
                  </div>
                ) : formData.analysis ? (
                  <div className="space-y-6">
                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <h3 className="font-medium text-green-800 mb-1">Total Income</h3>
                        <p className="text-2xl font-bold text-green-900">
                          ${formData.analysis.totalIncome.toLocaleString()}
                        </p>
                      </div>
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <h3 className="font-medium text-red-800 mb-1">Total Expenses</h3>
                        <p className="text-2xl font-bold text-red-900">
                          ${formData.analysis.totalExpenses.toLocaleString()}
                        </p>
                      </div>
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h3 className="font-medium text-blue-800 mb-1">Net Profit</h3>
                        <p className="text-2xl font-bold text-blue-900">
                          ${formData.analysis.netProfit.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {/* Categories */}
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Transaction Categories</h3>
                      <div className="space-y-3">
                        {formData.analysis.categories.map((category, index) => (
                          <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div>
                              <p className="font-medium text-gray-900">{category.name}</p>
                              <p className="text-sm text-gray-600">{category.type}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-gray-900">
                                ${category.amount.toLocaleString()}
                              </p>
                              <p className="text-sm text-gray-600">{category.percentage}%</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tax Calculation */}
                    <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
                      <h3 className="text-xl font-semibold text-indigo-900 mb-4">Tax Calculation</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-indigo-700">Net Profit:</span>
                          <span className="font-medium">${formData.analysis.netProfit.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-indigo-700">Tax Rate ({countries.find(c => c.code === formData.selectedCountry)?.name}):</span>
                          <span className="font-medium">{countries.find(c => c.code === formData.selectedCountry)?.taxRate}%</span>
                        </div>
                        <hr className="border-indigo-200" />
                        <div className="flex justify-between text-lg font-bold text-indigo-900">
                          <span>Estimated Tax:</span>
                          <span>${calculateTax().toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            )}

            {/* Step 5: Export */}
            {currentStep === 5 && (
              <div className="space-y-6 animate-fade-in">
                <div className="text-center mb-8">
                  <DocumentTextIcon className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Export Tax Report</h2>
                  <p className="text-gray-600">Download your comprehensive tax calculation report</p>
                </div>
                
                <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
                  <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-green-900 mb-2">Analysis Complete!</h3>
                  <p className="text-green-700 mb-6">
                    Your tax calculation is ready. The report includes transaction categorization, 
                    financial summary, and tax calculations for {formData.companyName}.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 text-left">
                      <h4 className="font-semibold text-gray-900 mb-2">Report Summary:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Company: {formData.companyName}</li>
                        <li>• Business Type: {formData.businessType}</li>
                        <li>• Jurisdiction: {countries.find(c => c.code === formData.selectedCountry)?.name}</li>
                        <li>• Total Transactions: {formData.analysis?.totalTransactions}</li>
                        <li>• Estimated Tax: ${calculateTax().toLocaleString()}</li>
                      </ul>
                    </div>
                    
                    <button
                      onClick={downloadReport}
                      className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center mx-auto"
                    >
                      <ArrowDownTrayIcon className="w-5 h-5 mr-2" />
                      Download Tax Report PDF
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              currentStep === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <ChevronLeftIcon className="w-5 h-5 mr-2" />
            Previous
          </button>
          
          {currentStep < 5 ? (
            <button
              onClick={nextStep}
              disabled={!isStepValid()}
              className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                isStepValid()
                  ? 'bg-blue-500 text-white hover:bg-blue-600'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              Next
              <ChevronRightIcon className="w-5 h-5 ml-2" />
            </button>
          ) : (
            <button
              onClick={() => {
                setCurrentStep(1);
                setFormData({
                  businessType: '',
                  companyName: '',
                  uploadedFile: null,
                  selectedCountry: '',
                  analysis: null
                });
              }}
              className="bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors duration-200"
            >
              Start New Analysis
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.5s ease-in-out;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default TaxWizard;
