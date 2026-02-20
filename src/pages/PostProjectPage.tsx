import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { ProjectFormData } from '../types';

const steps = ['Project Details', 'Budget & Timeline', 'Requirements', 'Review'];

export const PostProjectPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [successMessage, setSuccessMessage] = useState('');
  const [formData, setFormData] = useState<ProjectFormData>({
    title: '',
    category: '',
    description: '',
    budget: '',
    timeline: '',
    location: '',
    requirements: [],
  });
  const [errors, setErrors] = useState<Partial<ProjectFormData>>({});

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<ProjectFormData> = {};

    if (step === 0) {
      if (!formData.title) newErrors.title = 'Project title is required';
      if (!formData.category) newErrors.category = 'Category is required';
      if (!formData.description) newErrors.description = 'Description is required';
    } else if (step === 1) {
      if (!formData.budget) newErrors.budget = 'Budget is required';
      if (!formData.timeline) newErrors.timeline = 'Timeline is required';
      if (!formData.location) newErrors.location = 'Location is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(currentStep)) {
      // Handle form submission
      console.log('Form submitted:', formData);
      setSuccessMessage('✓ Project posted successfully! Redirecting...');
      setTimeout(() => navigate('/'), 2000);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name as keyof ProjectFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="form-step">
            <h2 className="step-title">Project Details</h2>
            
            <div className="form-group">
              <label htmlFor="title">Project Title</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Residential Foundation Installation"
                className={errors.title ? 'error' : ''}
              />
              {errors.title && <span className="error-message">{errors.title}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={errors.category ? 'error' : ''}
              >
                <option value="">Select a category</option>
                <option value="structural">Structural</option>
                <option value="electrical">Electrical</option>
                <option value="plumbing">Plumbing</option>
                <option value="roofing">Roofing</option>
                <option value="hvac">HVAC</option>
                <option value="finishing">Finishing</option>
              </select>
              {errors.category && <span className="error-message">{errors.category}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="description">Project Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
                placeholder="Describe your project in detail..."
                className={errors.description ? 'error' : ''}
              />
              {errors.description && <span className="error-message">{errors.description}</span>}
            </div>
          </div>
        );

      case 1:
        return (
          <div className="form-step">
            <h2 className="step-title">Budget & Timeline</h2>
            
            <div className="form-group">
              <label htmlFor="budget">Budget ($)</label>
              <input
                type="number"
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                placeholder="e.g., 50000"
                className={errors.budget ? 'error' : ''}
              />
              {errors.budget && <span className="error-message">{errors.budget}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="timeline">Timeline (weeks)</label>
              <input
                type="number"
                id="timeline"
                name="timeline"
                value={formData.timeline}
                onChange={handleChange}
                placeholder="e.g., 12"
                className={errors.timeline ? 'error' : ''}
              />
              {errors.timeline && <span className="error-message">{errors.timeline}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., Harare, Zimbabwe"
                className={errors.location ? 'error' : ''}
              />
              {errors.location && <span className="error-message">{errors.location}</span>}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="form-step">
            <h2 className="step-title">Requirements</h2>
            <p className="step-description">
              Select any specific requirements for your project
            </p>
            
            <div className="requirements-grid">
              {[
                'Licensed Contractor',
                'Insured',
                'Background Checked',
                'Emergency Service',
                '24/7 Availability',
                'Equipment Provided',
              ].map((req) => (
                <label key={req} className="checkbox-label">
                  <input
                    type="checkbox"
                    value={req}
                    checked={formData.requirements.includes(req)}
                    onChange={(e) => {
                      const updated = e.target.checked
                        ? [...formData.requirements, req]
                        : formData.requirements.filter((r) => r !== req);
                      setFormData((prev) => ({ ...prev, requirements: updated }));
                    }}
                  />
                  {req}
                </label>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="form-step review-step">
            <h2 className="step-title">Review Your Project</h2>
            <p style={{ opacity: 0.7, marginBottom: '32px', fontSize: '.9rem' }}>
              Please review your project details before posting. Once submitted, contractors will start bidding within 48 hours.
            </p>
            <div className="review-content">
              <div className="review-item">
                <strong>Title</strong>
                {formData.title}
              </div>
              <div className="review-item">
                <strong>Category</strong>
                {formData.category}
              </div>
              <div className="review-item">
                <strong>Description</strong>
                {formData.description}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div className="review-item">
                  <strong>Budget</strong>
                  ${parseInt(formData.budget).toLocaleString()}
                </div>
                <div className="review-item">
                  <strong>Timeline</strong>
                  {formData.timeline} weeks
                </div>
              </div>
              <div className="review-item">
                <strong>Location</strong>
                {formData.location}
              </div>
              <div className="review-item">
                <strong>Requirements</strong>
                <div style={{ marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {formData.requirements.length > 0 ? (
                    formData.requirements.map((req) => (
                      <span
                        key={req}
                        style={{
                          background: 'var(--rust)',
                          padding: '4px 12px',
                          fontSize: '.75rem',
                          borderRadius: '2px',
                          letterSpacing: '.08em',
                        }}
                      >
                        {req}
                      </span>
                    ))
                  ) : (
                    <span style={{ opacity: 0.5 }}>None specified</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="post-project-page">
      {successMessage && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          background: 'var(--rust)',
          color: 'var(--cream)',
          padding: '16px 24px',
          borderRadius: '4px',
          fontFamily: "'DM Mono', monospace",
          fontSize: '.85rem',
          letterSpacing: '.1em',
          zIndex: 9999,
          boxShadow: '0 4px 12px rgba(200, 75, 35, .3)',
        }}
        >
          {successMessage}
        </div>
      )}
      
      <div className="project-header">
        <h1>Post a Project</h1>
        <div className="step-indicator">
          {steps.map((step, index) => (
            <React.Fragment key={step}>
              <div className={`step-dot ${index <= currentStep ? 'active' : ''}`}>
                {index + 1}
              </div>
              {index < steps.length - 1 && <div className="step-line" />}
            </React.Fragment>
          ))}
        </div>
        <div className="step-labels">
          {steps.map((step, index) => (
            <span
              key={step}
              className={`step-label ${index === currentStep ? 'active' : ''}`}
            >
              {step}
            </span>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="project-form">
        {renderStep()}

        <div className="form-actions">
          {currentStep > 0 && (
            <Button type="button" variant="outline" onClick={handleBack}>
              ← Back
            </Button>
          )}
          {currentStep < steps.length - 1 ? (
            <Button type="button" variant="primary" onClick={handleNext}>
              Next →
            </Button>
          ) : (
            <Button type="submit" variant="primary">
              🚀 Post Project
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};