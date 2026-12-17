
import { Component } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-policy-details',
  imports: [RouterLink],
  templateUrl: './policy-details.html',
  styleUrl: './policy-details.css'
})
export class PolicyDetails {

  policyId: string = '';

  policies = [

    // 1. Life Insurance
    {
      id: 'life',
      name: 'Life Insurance',
      category: 'Life Protection',
      description: "Secure your family's financial future with comprehensive life coverage.",
      icon: '❤️',
      coverage: '₹50 Lakhs',
      premium: '₹8,000 / year',
      duration: '20 Years',

      benefits: [
        'Financial protection for your family',
        'Death benefit for nominees',
        'Tax benefits as per applicable laws',
        'Long-term financial security'
      ],

      eligibility: [
        'Minimum age: 18 years',
        'Maximum entry age depends on the plan',
        'Valid identity and address proof required'
      ],

      documents: [
        'Aadhaar Card',
        'PAN Card',
        'Address Proof',
        'Age Proof',
        'Income Proof'
      ],

      terms: 'Premiums must be paid regularly. Policy benefits are subject to policy conditions, exclusions and applicable terms.'
    },

    // 2. Health Insurance
    {
      id: 'health',
      name: 'Health Insurance',
      category: 'Health Protection',
      description: 'Get financial protection against unexpected medical and hospital expenses.',
      icon: '🏥',
      coverage: '₹10 Lakhs',
      premium: '₹12,000 / year',
      duration: '1 Year (Renewable)',

      benefits: [
        'Cashless hospitalization',
        'Pre and post hospitalization expenses',
        'Ambulance charges coverage',
        'Annual health checkups',
        'Medical expense protection'
      ],

      eligibility: [
        'Minimum age: 18 years',
        'Family members can be included',
        'Medical history must be disclosed'
      ],

      documents: [
        'Aadhaar Card',
        'PAN Card',
        'Address Proof',
        'Medical Reports',
        'Age Proof'
      ],

      terms: 'Coverage is subject to waiting periods, medical exclusions, network hospital conditions and policy renewal terms.'
    },

    // 3. Vehicle Insurance
    {
      id: 'vehicle',
      name: 'Vehicle Insurance',
      category: 'Vehicle Protection',
      description: 'Protect your vehicle against accidents, theft and unexpected damages.',
      icon: '🚗',
      coverage: '₹5 Lakhs',
      premium: '₹5,000 / year',
      duration: '1 Year (Renewable)',

      benefits: [
        'Protection against accidental damage',
        'Coverage against vehicle theft',
        'Third-party liability protection as applicable',
        'Financial support for covered repairs'
      ],

      eligibility: [
        'Vehicle must be legally registered',
        'Valid driving licence where required',
        'Vehicle details must be provided'
      ],

      documents: [
        'Vehicle Registration Certificate',
        'Driving Licence',
        'Aadhaar Card',
        'Previous Insurance Details'
      ],

      terms: 'Claims are subject to policy coverage, deductibles, exclusions and applicable motor insurance regulations.'
    },

    // 4. Home Insurance
    {
      id: 'home',
      name: 'Home Insurance',
      category: 'Property Protection',
      description: 'Protect your home and valuable belongings from unexpected risks.',
      icon: '🏠',
      coverage: '₹30 Lakhs',
      premium: '₹6,000 / year',
      duration: '5 Years',

      benefits: [
        'Protection against fire damage',
        'Coverage for specified natural disasters',
        'Protection for insured household belongings',
        'Financial assistance for covered property damage'
      ],

      eligibility: [
        'Applicant must own or have an insurable interest in the property',
        'Property details must be provided',
        'Property must satisfy insurer requirements'
      ],

      documents: [
        'Property Ownership Documents',
        'Aadhaar Card',
        'Address Proof',
        'Property Valuation Details'
      ],

      terms: 'Claims depend on insured property value, covered risks, exclusions and policy conditions.'
    },

    // 5. Travel Insurance
    {
      id: 'travel',
      name: 'Travel Insurance',
      category: 'Travel Protection',
      description: 'Enjoy your journeys with protection against travel-related emergencies.',
      icon: '✈️',
      coverage: '₹5 Lakhs',
      premium: '₹1,500 / trip',
      duration: 'Based on Trip',

      benefits: [
        'Emergency medical expense coverage',
        'Lost baggage protection',
        'Trip cancellation protection where covered',
        'Travel delay assistance',
        'Emergency travel support'
      ],

      eligibility: [
        'Valid travel details required',
        'Applicant must satisfy the plan age requirements',
        'Destination and travel dates must be provided'
      ],

      documents: [
        'Passport',
        'Travel Tickets',
        'Visa (if applicable)',
        'Aadhaar Card',
        'Travel Itinerary'
      ],

      terms: 'Coverage applies during the insured travel period and is subject to destination restrictions, exclusions and policy conditions.'
    },

    // 6. Education Insurance
    {
      id: 'education',
      name: 'Education Insurance',
      category: 'Education Protection',
      description: "Build a secure financial future for your child's education.",
      icon: '🎓',
      coverage: '₹25 Lakhs',
      premium: '₹10,000 / year',
      duration: '15 Years',

      benefits: [
        'Financial support for future education',
        'Long-term savings benefits',
        'Financial security for the child',
        'Support for planned education expenses'
      ],

      eligibility: [
        'Parent or guardian can apply',
        'Child must satisfy the plan age requirements',
        'Applicant must provide valid identity details'
      ],

      documents: [
        'Parent Aadhaar Card',
        'Parent PAN Card',
        'Child Birth Certificate',
        'Address Proof',
        'Income Proof'
      ],

      terms: 'Policy benefits depend on the selected plan, premium payment conditions, maturity terms and applicable exclusions.'
    }

  ];

  policy: any;

  constructor(private route: ActivatedRoute) {

    this.policyId = this.route.snapshot.paramMap.get('id') || '';

    this.policy = this.policies.find(
      p => p.id === this.policyId
    );

  }

}
