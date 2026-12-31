import { AIProvider } from './provider';
import { AIRequest, AIResponse } from './types';
import { ResponseFactory } from './responseFactory';

export class FallbackProvider implements AIProvider {
  public name = 'FallbackProvider';

  public async generateResponse(request: AIRequest): Promise<AIResponse> {
    const query = request.query.toLowerCase();

    // 1. COMPANY CATEGORY
    if (
      query.includes('who are you') ||
      query.includes('what is algorith') ||
      query.includes('what does algorith do') ||
      query.includes('about algorith') ||
      query.includes('philosophy') ||
      query.includes('four pillars') ||
      query.includes('vision') ||
      query.includes('mission') ||
      query.includes('what does algorith build')
    ) {
      return ResponseFactory.createCompanyResponse(request.requestId);
    }

    // 2. PACKAGES & PRICING CHECKS
    if (
      query.includes('package') ||
      query.includes('packages') ||
      query.includes('price') ||
      query.includes('pricing') ||
      query.includes('cost') ||
      query.includes('starter') ||
      query.includes('infrastructure care') ||
      query.includes('plan') ||
      query.includes('plans')
    ) {
      return ResponseFactory.createProductOverviewResponse(request.requestId);
    }

    // 3. PRODUCT GENERAL OVERVIEW
    if (
      query.includes('product') ||
      query.includes('products') ||
      query.includes('tools') ||
      query.includes('software products')
    ) {
      return ResponseFactory.createProductOverviewResponse(request.requestId);
    }

    // 4. BUSINESS SYSTEMS, SERVICES & AUTOMATION CATEGORY
    if (
      query.includes('service') ||
      query.includes('services') ||
      query.includes('business system') ||
      query.includes('booking') ||
      query.includes('appointment') ||
      query.includes('payment') ||
      query.includes('razorpay') ||
      query.includes('stripe') ||
      query.includes('portal') ||
      query.includes('crm') ||
      query.includes('lead form') ||
      query.includes('website') ||
      query.includes('web development') ||
      query.includes('hosting') ||
      query.includes('domain') ||
      query.includes('ssl') ||
      query.includes('dns') ||
      query.includes('api') ||
      query.includes('mcp') ||
      query.includes('chatbot') ||
      query.includes('automate') ||
      query.includes('automation') ||
      query.includes('solution') ||
      query.includes('solutions') ||
      query.includes('workflow') ||
      query.includes('transformation') ||
      query.includes('ai ')
    ) {
      return ResponseFactory.createSolutionResponse(request.requestId);
    }

    // 5. TECHNOLOGY CATEGORY
    if (
      query.includes('tech') ||
      query.includes('technology') ||
      query.includes('technologies') ||
      query.includes('architecture') ||
      query.includes('stack') ||
      query.includes('layer') ||
      query.includes('security') ||
      query.includes('vpc')
    ) {
      return ResponseFactory.createTechnologyResponse(request.requestId);
    }

    // 6. CONTACT & PROJECT CATEGORY
    if (
      query.includes('contact') ||
      query.includes('start a project') ||
      query.includes('start project') ||
      query.includes('hire') ||
      query.includes('quote') ||
      query.includes('talk to') ||
      query.includes('work with')
    ) {
      return ResponseFactory.createContactResponse(request.requestId);
    }

    // 7. UNKNOWN CATEGORY (Section 8: Never hallucinate)
    return ResponseFactory.createUnknownResponse(request.requestId);
  }
}
