"use client"
import React, { useState } from 'react';
import { 
  User, 
  Phone, 
  Mail, 
  Home, 
  MapPin, 
  DollarSign, 
  Calendar,
  MessageSquare,
  Clock,
  Send,
  Building2,
  TrendingUp,
  Target
} from 'lucide-react';
import axios from "axios"; // Import Axios


const EstateFlowAIForm = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    phone_no: '',
    email: '',
    lead_type: 'Buying',
    property_type: 'House',
    property_size: 0,
    location: '',
    budget_range: {
      min: '', // Correctly nested
      max: '', // Correctly nested
    },
    purpose: 'Personal Use',
    detailed_req: '',
    urgency: 'Medium',
    prefer_contact: 'WhatsApp',
    best_time_to_contact: 'Morning',
  });

  const handleSubmit = async(e) => {
    e.preventDefault();
    // console.log('Form submitted:', formData);
    // API integration would go here
    try{
      const res=await axios.post("https://ilse-unlisping-uncomparably.ngrok-free.dev/api/submit-inquiry",formData,{
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Response:", res.data); // Log the response for debugging
      alert("Form submitted successfully!");
    } catch (err) {
      console.error("Error submitting form:", err.response?.data || err.message);
      alert("Failed to submit the form. Please try again.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
  
    // Handle nested fields like budget_range.min and budget_range.max
    if (name.includes('budget_range')) {
      const [parent, child] = name.split('.');
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };  
       
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-lg">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
              EstateFlow AI
            </h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg md:text-xl">
            AI-Powered Real Estate Lead Management System
          </p>
          <p className="text-gray-500 mt-2 text-sm md:text-base">
            Complete this form and our AI will instantly match you with the perfect properties
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl mx-auto">
          {/* Form Header */}
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Property Inquiry Form
            </h2>
            <p className="text-blue-100">
              Fill in your requirements and get matched with ideal properties in minutes
            </p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2 text-blue-100">
                <Clock className="w-5 h-5" />
                <span className="text-sm">Takes only 2 minutes</span>
              </div>
              <div className="flex items-center gap-2 text-blue-100">
                <Target className="w-5 h-5" />
                <span className="text-sm">AI-Powered Matching</span>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="p-6 md:p-8 lg:p-10">
            {/* Progress Indicator */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-blue-600">Progress</span>
                <span className="text-sm font-medium text-blue-600">25%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full w-1/4"></div>
              </div>
            </div>

            <div className="space-y-8">
              {/* Section 1: Personal Information */}
              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Personal Information</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Name Field */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <User className="w-4 h-4" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Phone Field */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <Phone className="w-4 h-4" />
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone_no"
                      value={formData.phone_no}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                      placeholder="0300-1234567"
                    />
                  </div>

                  {/* Email Field */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <Mail className="w-4 h-4" />
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
              </section>

              {/* Section 2: Property Requirements */}
              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <Home className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Property Requirements</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Lead Type */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Lead Type *</label>
                    <select
                      name="lead_type"
                      value={formData.lead_type}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    >
                      <option value="Buying">Buying</option>
                      <option value="Selling">Selling</option>
                      <option value="Renting">Renting</option>
                      <option value="Investment">Investment</option>
                    </select>
                  </div>

                  {/* Property Type */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Property Type *</label>
                    <select
                      name="property_type"
                      value={formData.property_type}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    >
                      <option value="House">House</option>
                      <option value="Plot">Plot</option>
                      <option value="Apartment">Apartment</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Shop">Shop</option>
                      <option value="Office">Office</option>
                    </select>
                  </div>

                  {/* Property Size */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Property Size *</label>
                    <select
                      name="property_size"
                      value={formData.property_size}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    >
                      <option value="5 Marla">5 Marla</option>
                      <option value="10 Marla">10 Marla</option>
                      <option value="1 Kanal">1 Kanal</option>
                      <option value="2 Kanal">2 Kanal</option>
                      <option value="Custom">Custom Size</option>
                    </select>
                  </div>

                  {/* Location */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <MapPin className="w-4 h-4" />
                      Location / Area Preference *
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                      placeholder="e.g., DHA Phase 6, Lahore"
                    />
                  </div>

                  {/* Budget Range */}
                  <div className="space-y-2">
  <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
    <DollarSign className="w-4 h-4" />
    Budget Range *
  </label>
  <div className="grid grid-cols-2 gap-3">
    <input
      type="text"
      name="budget_range.min" // Updated name for nested object
      value={formData.budget_range.min}
      onChange={handleChange}
      required
      className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
      placeholder="Min"
    />
    <input
      type="text"
      name="budget_range.max" // Updated name for nested object
      value={formData.budget_range.max}
      onChange={handleChange}
      required
      className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
      placeholder="Max"
    />
  </div>
</div>

                  {/* Purpose */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Purpose</label>
                    <select
                      name="purpose"
                      value={formData.purpose}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    >
                      <option value="Personal Use">Personal Use</option>
                      <option value="Investment">Investment</option>
                      <option value="Rental Income">Rental Income</option>
                      <option value="Commercial Use">Commercial Use</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* Section 3: Additional Details */}
              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <MessageSquare className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Additional Requirements</h3>
                </div>

                {/* Message/Requirements */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Detailed Requirements (AI will analyze this) *
                  </label>
                  <textarea
                    name="detailed_req"
                    value={formData.detailed_req}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none"
                    placeholder="Describe your requirements in detail. Example: 'I need a 10 Marla house in DHA Phase 6, possession required in 2 months, modern kitchen, 4 bedrooms...'"
                  />
                  <p className="text-sm text-gray-500">
                    Our AI will analyze this and match you with perfect properties
                  </p>
                </div>

                {/* Urgency Level */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">
                    How Urgent Is Your Requirement? *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {['High', 'Medium', 'Low', 'Just exploring'].map((level) => (
                      <label
                        key={level}
                        className={`relative flex flex-col items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                          formData.urgency === level
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="urgency"
                          value={level}
                          checked={formData.urgency === level}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div className={`text-lg font-medium ${
                          formData.urgency === level ? 'text-blue-600' : 'text-gray-700'
                        }`}>
                          {level}
                        </div>
                        <div className="text-sm text-gray-500 mt-1">
                          {level === 'High' && '(within 1 week)'}
                          {level === 'Medium' && '(1–3 weeks)'}
                          {level === 'Low' && '(1–2 months)'}
                          {level === 'Just exploring' && '(No timeline)'}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </section>

              {/* Section 4: Contact Preferences */}
              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Clock className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Contact Preferences</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Contact Method */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Preferred Contact Method
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {['WhatsApp', 'Call', 'Email', 'SMS'].map((method) => (
                        <label
                          key={method}
                          className={`flex items-center justify-center p-3 border rounded-lg cursor-pointer transition-all duration-200 ${
                            formData.prefer_contact === method
                              ? 'border-green-500 bg-green-50 text-green-600'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name="prefer_contact"
                            value={method}
                            checked={formData.prefer_contact === method}
                            onChange={handleChange}
                            className="sr-only"
                          />
                          {method}
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Best Time to Contact */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Best Time to Contact
                    </label>
                    <select
                      name="best_time_to_contact"
                      value={formData.best_time_to_contact}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    >
                      <option value="Morning">Morning (9 AM - 12 PM)</option>
                      <option value="Afernoon">Afternoon (12 PM - 5 PM)</option>
                      <option value="Evening">Evening (5 PM - 9 PM)</option>
                      <option value="Any time">Any time</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* AI Benefits Section */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp className="w-6 h-6 text-indigo-600" />
                  <h4 className="text-lg font-bold text-gray-800">AI-Powered Benefits</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Target className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-700">Smart Matching</h5>
                      <p className="text-sm text-gray-600">AI matches you with perfect properties</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-indigo-100 rounded-lg">
                      <Clock className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-700">Instant Processing</h5>
                      <p className="text-sm text-gray-600">High-urgency leads get immediate attention</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <MessageSquare className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-700">AI Summary</h5>
                      <p className="text-sm text-gray-600">Agents get clear, concise requirements</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-sm text-gray-600">
                    <p className="font-medium">⏱️ Takes only 2 minutes to complete</p>
                    <p>Our AI will process your request immediately</p>
                  </div>
                  <button
                    type="submit"
                    className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    <span className="text-lg">Submit & Get AI Matches</span>
                  </button>
                </div>
                <p className="text-center text-sm text-gray-500 mt-4">
                  By submitting, you agree to our terms and privacy policy. Our AI will process your request.
                </p>
              </div>
            </div>
          </form>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-gray-600 max-w-2xl mx-auto">
          <p className="text-sm">
            This form is powered by EstateFlow AI - Advanced Real Estate Lead Automation System
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-4 text-xs">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              100% Secure & Private
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              AI-Powered Analysis
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              Instant Agent Notification
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EstateFlowAIForm;