import { AIResponse, AIResponseCategory } from './types';
import {
  VERIFIED_COMPANY_DATA,
  VERIFIED_PRODUCTS_DATA,
  VERIFIED_SOLUTIONS_DATA,
  VERIFIED_TECHNOLOGY_DATA
} from '../../data/aiAgent';

export class ResponseFactory {
  /**
   * 2. COMPANY RESPONSE
   */
  public static createCompanyResponse(requestId?: string): AIResponse {
    return {
      id: "fallback-company-001",
      mode: "fallback",
      category: "company",
      message: "ALGorith Technologies designs and develops websites, digital infrastructure, software integrations, AI & automation, and business systems for modern businesses.",
      confidence: "high",
      source: {
        type: "verified_company_data",
        label: "ALGorith Technologies"
      },
      suggestions: [
        {
          label: "Explore all 5 services",
          prompt: "Show me all ALGorith services."
        },
        {
          label: "View packages & pricing",
          prompt: "Show me ALGorith service packages."
        }
      ],
      actions: [
        {
          label: "About ALGorith",
          type: "navigate",
          target: "/about"
        },
        {
          label: "Contact ALGorith",
          type: "contact"
        }
      ],
      metadata: {
        requestId,
        fallbackReason: "verified_knowledge_match"
      }
    };
  }

  /**
   * 3. PRODUCT / PACKAGE OVERVIEW RESPONSE
   */
  public static createProductOverviewResponse(requestId?: string): AIResponse {
    return {
      id: "fallback-product-001",
      mode: "fallback",
      category: "product",
      message: "ALGorith offers five structured service packages:\n• Web Starter (₹4,999 – ₹9,999)\n• Business Website (₹12,999 – ₹29,999)\n• Business Automation (₹19,999 – ₹59,999+)\n• AI & Advanced Web Solutions (Custom Quotation)\n• Digital Infrastructure Care (₹999 – ₹4,999/mo)",
      confidence: "high",
      source: {
        type: "verified_company_data",
        label: "ALGorith Packages"
      },
      suggestions: [
        {
          label: "Explore all 5 services",
          prompt: "Show me all ALGorith services."
        },
        {
          label: "Start a project",
          prompt: "I want to start a project."
        }
      ],
      actions: [
        {
          label: "View Packages",
          type: "navigate",
          target: "/packages"
        }
      ],
      metadata: {
        requestId,
        fallbackReason: "verified_knowledge_match"
      }
    };
  }

  /**
   * 4. SPECIFIC PRODUCT / PACKAGE RESPONSE
   */
  public static createSpecificProductResponse(productId: string, requestId?: string): AIResponse {
    const product = VERIFIED_PRODUCTS_DATA.find((p) => p.id === productId);

    if (productId === 'algorith-ai' || !product) {
      return {
        id: "fallback-product-ai-001",
        mode: "fallback",
        category: "product",
        message: "ALGorith AI is part of the ALGorith technology ecosystem, focused on AI and intelligent agent capabilities.",
        confidence: "high",
        source: {
          type: "verified_company_data",
          label: "ALGorith AI"
        },
        suggestions: [
          {
            label: "What can AI agents do?",
            prompt: "What can AI agents do?"
          },
          {
            label: "Explore services",
            prompt: "Show me AI and automation services."
          }
        ],
        actions: [
          {
            label: "View Packages",
            type: "navigate",
            target: "/packages"
          }
        ],
        metadata: {
          requestId,
          fallbackReason: "verified_knowledge_match"
        }
      };
    }

    return {
      id: `fallback-product-${product.id}-001`,
      mode: "fallback",
      category: "product",
      message: `${product.name} is part of the ALGorith technology ecosystem, focused on ${product.description}`,
      confidence: "high",
      source: {
        type: "verified_company_data",
        label: product.name
      },
      suggestions: [
        {
          label: `Capabilities of ${product.name}`,
          prompt: `What are the capabilities of ${product.name}?`
        },
        {
          label: "Explore packages",
          prompt: "Show me ALGorith packages."
        }
      ],
      actions: [
        {
          label: "View Packages",
          type: "navigate",
          target: "/packages"
        }
      ],
      metadata: {
        requestId,
        fallbackReason: "verified_knowledge_match"
      }
    };
  }

  /**
   * 5. SERVICE RESPONSE
   */
  public static createSolutionResponse(requestId?: string): AIResponse {
    return {
      id: "fallback-solution-001",
      mode: "fallback",
      category: "solution",
      message: "ALGorith provides five core service categories:\n• A. Website Development\n• B. Digital Infrastructure\n• C. Software & Integrations\n• D. AI & Automation\n• E. Business Systems (online booking & appointment systems, payment gateway integration, lead forms & CRM integrations, customer portals & workflow systems)",
      confidence: "high",
      source: {
        type: "verified_company_data",
        label: "ALGorith Services"
      },
      suggestions: [
        {
          label: "View Packages",
          prompt: "Show me ALGorith service packages."
        },
        {
          label: "Start a Project",
          prompt: "I want to start a project."
        }
      ],
      actions: [
        {
          label: "Explore Services",
          type: "navigate",
          target: "/services"
        }
      ],
      metadata: {
        requestId,
        fallbackReason: "verified_knowledge_match"
      }
    };
  }

  /**
   * 6. TECHNOLOGY RESPONSE
   */
  public static createTechnologyResponse(requestId?: string): AIResponse {
    return {
      id: "fallback-technology-001",
      mode: "fallback",
      category: "technology",
      message: "The ALGorith technology architecture connects AI, agents, automation, data, analytics and business applications.",
      confidence: "high",
      source: {
        type: "verified_company_data",
        label: "ALGorith Technology"
      },
      suggestions: [
        {
          label: "AI agents",
          prompt: "What are AI agents?"
        },
        {
          label: "Automation",
          prompt: "How does automation fit into the architecture?"
        }
      ],
      actions: [
        {
          label: "Explore Technology",
          type: "navigate",
          target: "/technology"
        }
      ],
      metadata: {
        requestId,
        fallbackReason: "verified_knowledge_match"
      }
    };
  }

  /**
   * 7. CONTACT / PROJECT RESPONSE
   */
  public static createContactResponse(requestId?: string): AIResponse {
    return {
      id: "fallback-contact-001",
      mode: "fallback",
      category: "contact",
      message: "I'd be happy to help you start a conversation with ALGorith. You can describe your project, automation requirement, software idea or technology challenge through the contact form.",
      confidence: "high",
      source: {
        type: "verified_company_data",
        label: "ALGorith Contact"
      },
      actions: [
        {
          label: "Start a Project",
          type: "start_project"
        },
        {
          label: "Contact ALGorith",
          type: "contact"
        }
      ],
      metadata: {
        requestId,
        fallbackReason: "verified_knowledge_match"
      }
    };
  }

  /**
   * 8. UNKNOWN RESPONSE (Never hallucinate)
   */
  public static createUnknownResponse(requestId?: string): AIResponse {
    return {
      id: "fallback-unknown-001",
      mode: "fallback",
      category: "unknown",
      message: "I don't have enough verified information to answer that accurately yet.",
      confidence: "low",
      source: {
        type: "system",
        label: "ALGorith AI Agent"
      },
      suggestions: [
        {
          label: "Explore Packages",
          prompt: "Show me ALGorith packages."
        },
        {
          label: "Explore Services",
          prompt: "Show me ALGorith services."
        },
        {
          label: "Contact ALGorith",
          prompt: "I want to contact ALGorith."
        }
      ],
      actions: [
        {
          label: "Packages",
          type: "navigate",
          target: "/packages"
        },
        {
          label: "Services",
          type: "navigate",
          target: "/services"
        },
        {
          label: "Contact",
          type: "contact"
        }
      ],
      metadata: {
        requestId,
        fallbackReason: "unverified_or_out_of_scope"
      }
    };
  }

  /**
   * 9. PROVIDER FAILURE RESPONSE
   */
  public static createProviderUnavailableResponse(requestId?: string): AIResponse {
    return {
      id: "fallback-provider-001",
      mode: "fallback",
      category: "general",
      message: "ALGorith AI Agent is temporarily using verified ALGorith knowledge. I can still help you explore our five core services, packages, and technology stack.",
      confidence: "high",
      source: {
        type: "verified_company_data",
        label: "ALGorith Knowledge Mode"
      },
      metadata: {
        fallbackReason: "primary_provider_unavailable",
        requestId
      },
      suggestions: [
        {
          label: "Explore Services",
          prompt: "Show me all ALGorith services."
        },
        {
          label: "Explore Packages",
          prompt: "Show me ALGorith service packages."
        }
      ],
      actions: [
        {
          label: "Services",
          type: "navigate",
          target: "/services"
        },
        {
          label: "Packages",
          type: "navigate",
          target: "/packages"
        }
      ]
    };
  }

  /**
   * 10. RATE-LIMIT RESPONSE
   */
  public static createRateLimitResponse(requestId?: string): AIResponse {
    return {
      id: "fallback-rate-limit-001",
      mode: "error",
      category: "general",
      message: "The AI Agent has reached its current request limit. Please try again later or continue exploring ALGorith through the website.",
      source: {
        type: "system",
        label: "ALGorith AI Agent"
      },
      actions: [
        {
          label: "Explore Packages",
          type: "navigate",
          target: "/packages"
        },
        {
          label: "Contact ALGorith",
          type: "contact"
        }
      ],
      metadata: {
        fallbackReason: "rate_limit_exceeded",
        requestId
      }
    };
  }

  /**
   * 11. TIMEOUT RESPONSE
   */
  public static createTimeoutResponse(requestId?: string): AIResponse {
    return {
      id: "fallback-timeout-001",
      mode: "fallback",
      category: "general",
      message: "The AI Agent is taking longer than expected. I can still help you explore verified ALGorith information.",
      source: {
        type: "verified_company_data",
        label: "ALGorith Knowledge Mode"
      },
      metadata: {
        fallbackReason: "provider_timeout",
        requestId
      },
      actions: [
        {
          label: "Try Again",
          type: "retry"
        }
      ]
    };
  }

  /**
   * 12. INVALID AI RESPONSE
   */
  public static createInvalidAIResponse(requestId?: string): AIResponse {
    return {
      id: "fallback-invalid-response-001",
      mode: "fallback",
      category: "general",
      message: "I couldn't produce a reliable response to that request. Please try asking in a different way.",
      confidence: "high",
      source: {
        type: "system",
        label: "ALGorith AI Agent"
      },
      metadata: {
        fallbackReason: "invalid_ai_response",
        requestId
      },
      actions: [
        {
          label: "Try Again",
          type: "retry"
        }
      ]
    };
  }

  /**
   * Normalizes arbitrary or Gemini provider output to canonical AIResponse
   */
  public static normalizeAIResponse(
    text: string,
    category: AIResponseCategory = 'general',
    requestId?: string
  ): AIResponse {
    return {
      id: `ai-resp-${Date.now()}`,
      mode: "ai",
      category,
      message: text.trim(),
      confidence: "high",
      source: {
        type: "ai_model",
        label: "ALGorith AI Agent (Gemini)"
      },
      suggestions: [
        {
          label: "Explore Services",
          prompt: "Show me all ALGorith services."
        },
        {
          label: "Start a Project",
          prompt: "I want to start a project."
        }
      ],
      actions: [
        {
          label: "Start a Project",
          type: "start_project"
        }
      ],
      metadata: {
        provider: "gemini",
        requestId
      }
    };
  }
}
