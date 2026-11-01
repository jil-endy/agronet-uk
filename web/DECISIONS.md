# AgroNet UK - Technical Decisions Log

## Framework Selection: Next.js 16 (App Router)

**Decision**: Use Next.js 16 with App Router for the frontend and API routes.

**Rationale**:
- App Router provides superior data fetching, layout, and routing capabilities
- Built-in React Server Components reduce client-side JavaScript
- Edge Runtime support for better performance
- File-system routing simplifies development
- API routes allow backend logic without separate server

**Trade-offs Considered**:
- Considered Remix but chose Next.js for better ecosystem and Vercel integration
- Considered plain React but chose Next.js for SSR, SEO, and built-in optimizations

## Styling System: TailwindCSS + shadcn/ui

**Decision**: Use TailwindCSS for utility-first styling with shadcn/ui for accessible, customizable components.

**Rationale**:
- Tailwind enables rapid UI development while maintaining design consistency
- shadcn/ui provides Radix-based components that are fully accessible and customizable
- Utility-first approach reduces CSS bundle size through purging
- Easy to implement the AgroNet UK design system with custom color palette

**Trade-offs Considered**:
- Considered Chakra UI but chose shadcn/ui for smaller bundle size and more control
- Considered CSS Modules but chose Tailwind for faster development velocity

## Authentication: Supabase Auth

**Decision**: Use Supabase Auth with email/password and Google OAuth providers.

**Rationale**:
- Integrated with Supabase database for seamless user management
- Provides row-level security (RLS) built-in
- Handles email verification, password reset, and session management
- Generous free tier suitable for startup

**Trade-offs Considered**:
- Considered Auth0 but chose Supabase for tighter integration and lower cost
- Considered Firebase Auth but chose Supabase for open-source nature and PostgreSQL preference

## Database: Supabase (PostgreSQL)

**Decision**: Use Supabase as managed PostgreSQL provider.

**Rationale**:
- Combines database, auth, storage, and realtime in one platform
- Provides GUI for database management
- Built-in row-level security policies
- Edge functions for serverless logic
- Generous free tier

**Trade-offs Considered**:
- Considered self-hosted PostgreSQL but chose Supabase for reduced DevOps overhead
- Considered Firebase Firestore but chose PostgreSQL for relational data needs and ACID compliance

## ORM: Prisma

**Decision**: Use Prisma ORM for database access.

**Rationale**:
- Type-safe database client with excellent TypeScript integration
- Migration system for schema evolution
- Powerful query builder
- Good developer experience with schema visualization

**Trade-offs Considered**:
- Considered Drizzle ORM but chose Prisma for more mature ecosystem
- Considered TypeORM but chose Prisma for better performance and DX
- Considered raw SQL with query builder but chose Prisma for type safety

## Styling Framework: TailwindCSS + Custom Design System

**Decision**: Implement AgroNet UK design system using TailwindCSS with custom color palette and typography.

**Color Palette Implementation**: 
- Primary: Deep Forest Green #1A3C2B (from spec)
- Accent: Harvest Gold #C8832A (from spec)
- Background: Cream Linen #FAF7F2 (from spec)
- Surface: Warm White #FFFFFF (from spec)
- Text: Charcoal #2C2C2A (from spec)
- Muted: Warm Grey #6B6560 (from spec)
- Success: Sage #4A7C59 (from spec)
- Warning: Amber #D4822A (from spec)
- Error: Terracotta #C0392B (from spec)

**Typography**: 
- Headings: Playfair Display (serif)
- Body: Inter (sans-serif)

## State Management: TanStack Query (React Query)

**Decision**: Use TanStack Query for server state management.

**Rationale**: 
- Excellent caching, background updates, and stale-while-revalidate
- Automatic garbage collection and deduplication
- Pagination and infinite query helpers
- Devtools for debugging
- Reduces boilerplate for data fetching

**Trade-offs Considered**: 
- Considered React Context but chose TanQuery for complex data fetching needs
- Considered Redux Toolkit but chose TanQuery for server-state specific solution
- Considered Zustand but chose TanQuery for built-in caching and updates

## Forms: React Hook Form + Zod

**Decision**: Use React Hook Form with Zod validation.

**Rationale**: 
- Minimal re-renders and excellent performance
- Built-in validation schema resolver
- Easy integration with UI libraries
- Small bundle size
- Great developer experience

**Trade-offs Considered**: 
- Considered Formik but chose RHF for better performance
- Considered plain controlled components but chose RHF for reduced boilerplate
- Considered Valibod but chose Zod for wider adoption and better DX

## Animations: Framer Motion

**Decision**: Use Framer Motion for animations and micro-interactions.

**Rationale**: 
- Simple API for complex animations
- Layout animations and shared element transitions
- SVG and path animation capabilities
- Good performance with requestAnimationFrame
- Variants for easy animation definition

**Trade-offs Considered**: 
- Considered CSS transitions but chose Framer Motion for complex animation needs
- Considered React Spring but chose Framer Motion for simpler API
- Considered GSAP but chose Framer Motion for React-specific optimizations

## Icons: Lucide React

**Decision**: Use Lucide React for icon set.

**Rationale**: 
- Consistently designed, MIT-licensed icons
- Tree-shakeable for optimal bundle size
- Consistent stroke width and style
- Regularly updated with new icons
- Simple SVG components

**Trade-offs Considered**: 
- Considered Heroicons but chose Lucide for more extensive icon set
- Considered Font Awesome but chose Lucide for lighter weight and MIT license
- Considered custom SVG icons but chose Lucide for consistency and maintenance

## Date Handling: date-fns

**Decision**: Use date-fns for date manipulation and formatting.

**Rationale**: 
- Immutable and pure functions
- Tree-shakable with modulo builds
- Excellent internationalization (though we're UK-only)
- Comprehensive functionality
- Smaller than Moment.js

**Trade-offs Considered**: 
- Considered Day.js but chose date-fns for functional programming approach
- Considered Luxon but chose date-fns for simpler API
- Considered built-in Date methods but chose date-fns for consistency and features

## Charts: Recharts

**Decision**: Use Recharts for data visualization.

**Rationale**: 
- Built on React and D3, combining best of both worlds
- Responsive and customizable chart components
- Tooltip, legend, and brush components included
- Good documentation and examples
- Active maintenance

**Trade-offs Considered**: 
- Considered Chart.js but chose Recharts for better React integration
- Considered Victory but chose Recharts for D3-like flexibility
- Considered raw D3 but chose Recharts for faster development with React

## PDF Generation: @react-pdf/renderer

**Decision**: Use @react-pdf/renderer for PDF generation (invoices, reports).

**Rationale**: 
- React-like API for PDF generation
- Supports text, images, tables, and vector graphics
- Can generate PDFs on server or client
- Good for invoices, reports, and certificates
- Active maintenance

**Trade-offs Considered**: 
- Considered puppeteer but chose react-pdf for simpler API and React consistency
- Considered html-to-pdf but chose react-pdf for better control and reliability
- Considered jsPDF but chose react-pdf for better layout capabilities

## Maps: Mapbox GL JS

**Decision**: Use Mapbox GL JS for interactive maps.

**Rationale**: 
- Highly customizable and performant
- Offline capabilities for field use
- Custom styling to match brand
- Great documentation and examples
- Wide adoption in industry

**Trade-offs Considered**: 
- Considered Google Maps but chose Mapbox for better customization and pricing
- Considered Leaflet but chose Mapbox for performance with large datasets
- Considered MapLibre but chose Mapbox for better documentation and features

## Notifications System

**Decision**: Implement multi-channel notification system with:
- In-app (Supabase Realtime)
- Email (Resend)
- SMS (Twilio - order dispatched/delivered only)

**Rationale**: 
- Resend provides simple email API with good deliverability
- Twilio is industry leader for SMS with global coverage
- Supabase Realtime provides real-time updates without complex WebSocket management
- Channel-specific messaging prevents notification fatigue

**Trade-offs Considered**: 
- Considered SendGrid but chose Resend for simpler API and better DX
- Considered Plivo for SMS but chose Twilio for better documentation and reliability
- Considered WebSocket directly but chose Supabase Realtime for easier integration

## Payments: Stripe

**Decision**: Use Stripe for all payment processing.

**Components**: 
- Stripe Payment Element for consumer checkout (card, Apple Pay, Google Pay)
- Stripe Connect for farmer payouts (Express accounts)
- Stripe Subscriptions for AgroNet Plus and CSA subscriptions
- Stripe Invoicing for B2B/Enterprise invoices
- Webhooks for event handling

**Rationale**: 
- Industry standard for online payments
- Excellent documentation and developer tools
- Handles PCI compliance
- Supports complex payment flows (marketplace, subscriptions, Connect)
- Robust fraud prevention (Radar)

**Trade-offs Considered**: 
- Considered PayPal but chose Stripe for better developer experience and more features
- Considered Adyen but chose Stripe for simpler integration and better documentation
- Considered building custom payment processing but chose Stripe for security and compliance

## File Storage: Supabase Storage

**Decision**: Use Supabase Storage for file uploads (farm images, product photos, documents).

**Rationale**: 
- Integrated with Supabase project
- Built-in CDN for fast delivery
- Row-level security policies
- Support for public and private buckets
- Image transformation capabilities

**Trade-offs Considered**: 
- Considered AWS S3 but chose Supabase Storage for simpler integration and unified billing
- Considered Cloudinary but chose Supabase Storage for lower cost and sufficient features
- Considered Firebase Storage but chose Supabase for consistency with other services

## Search: PostgreSQL Full-Text Search

**Decision**: Use PostgreSQL full-text search with pg_trgm extension for product and farm search.

**Rationale**: 
- Already have PostgreSQL via Supabase
- Good enough for MVP and early stages
- Supports fuzzy matching with trigram indexes
- Can be upgraded to Elasticsearch or Algolia later if needed
- No additional infrastructure or cost

**Trade-offs Considered**: 
- Considered Elasticsearch but chose PostgreSQL FTS for simplicity and cost
- Considered Algolia but chose PostgreSQL FTS for lower cost and sufficient MVP features
- Considered TitanSearch but chose PostgreSQL FTS for implementation simplicity

## Caching Strategy

**Decision**: Implement multi-level caching:
- Browser caching via Cache-Control headers
- CDN caching (Vercel Edge Network)
- Application-level caching (TanStack Query)
- Database-level buffering (PostgreSQL buffer cache)
- API response caching for expensive operations

**Rationale**: 
- Reduces latency and server load
- Improves user experience
- Cost-effective scaling
- Industry best practice

**Trade-offs Considered**: 
- Considered Redis but chose multi-layer approach for simplicity
- Considered Memcached but chose multi-layer approach for better integration
- Considered no caching initially but chose proactive approach for performance

## Monitoring and Logging

**Decision**: Implement structured logging with:
- Error tracking (Sentry)
- Performance monitoring (Vercel Analytics)
- Custom analytics for business metrics
- Health checks and uptime monitoring

**Rationale**: 
- Essential for production applications
- Enables proactive issue detection
- Provides insights for optimization
- Required for SLA compliance

**Trade-offs Considered**: 
- Considered ELK stack but chose managed services for lower operational overhead
- Considered Datadog but chose Vercel + Sentry for better Next.js integration
- Considered basic console logs but chose proper logging for production readiness

## Deployment: Vercel

**Decision**: Deploy frontend and API routes to Vercel.

**Rationale**: 
- Seamless Next.js integration
- Automatic deployments from Git
- Edge Functions for low-latency API routes
- Built-in CDN and image optimization
- Preview deployments for pull requests
- Generous free tier for startup
- Cron jobs for scheduled tasks

**Trade-offs Considered**: 
- Considered Netlify but chose Vercel for better Next.js support
- Considered AWS Amplify but chose Vercel for simpler Next.js deployment
- Considered self-hosted but chose Vercel for reduced DevOps overhead
- Considered Railway but chose Vercel for superior Next.js integration

## Environment Variables

**Decision**: Use environment-specific .env files with validation.

**Structure**: 
- .env.example - template with all required variables
- .env.local - local development (gitignored)
- .env.production - production variables
- Validation at build time for required variables

**Rationale**: 
- Prevents committing secrets to repository
- Ensures all required variables are present
- Supports different configurations per environment
- Industry standard practice

**Security**: 
- All secrets stored in Vercel environment variables for production
- Never commit .env files to repository
- Use environment variable prefixing (NEXT_PUBLIC_) for client-side exposure

## Error Handling

**Decision**: Implement centralized error handling with:
- API route error boundaries
- React error boundaries for UI
- Logging to external service (Sentry)
- User-friendly error messages
- Graceful degradation when possible

**Rationale**: 
- Improves user experience
- Prevents crashing the entire application
- Enables tracking and fixing issues
- Required for production applications

**Security**: 
- Never expose stack traces or internal details to users
- Log detailed errors server-side only
- Return generic error messages to clients

## Testing Strategy

**Decision**: Implement testing pyramid:
- Unit tests (Vitest) for utilities and pure functions
- Integration tests (Vitest + Supertest) for API routes
- End-to-end tests (Playwright) for critical user flows
- Visual regression tests (optional) for UI consistency

**Rationale**: 
- Catches bugs early in development
- Provides confidence when refactoring
- Ensures critical user journeys work
- Industry best practice for quality assurance

**Trade-offs Considered**: 
- Considered Cypress but chose Playwright for better performance and API
- Considered Jest but chose Vitest for better ESBuild integration and speed
- Considered no testing initially but chose proactive approach for quality

## Performance Optimization

**Decision**: Implement performance optimizations:
- Code splitting and dynamic imports
- Image optimization (Next.js Image component)
- Font optimization (Google Fonts with swap strategy)
- Bundle analysis and optimization
- Server Components where appropriate
- Streaming SSR for slow data fetching
- Prefetching for navigation
- Compression (gzip/brotli)
- Caching strategies

**Rationale**: 
- Core Web Vitals impact SEO and user experience
- Fast loading critical for conversion
- Mobile performance essential for farmers in field
- Cost-effective scaling

## Accessibility (WCAG 2.1 AA)

**Decision**: Ensure WCAG 2.1 AA compliance with:
- Semantic HTML elements
- Proper ARIA labels and roles
- Keyboard navigation support
- Sufficient color contrast (minimum 4.5:1)
- Responsive design for all screen sizes
- Focus management and visible focus indicators
- Alternative text for images
- Form labels and error identification
- Skip navigation links
- Language attributes

**Rationale**: 
- Legal requirement in many jurisdictions
- Ethical imperative for inclusive design
- Expands potential user base
- Improves usability for all users
- Often improves SEO

## Internationalization (i18n)

**Decision**: UK English only for MVP, with architecture ready for expansion.

**Implementation**: 
- All strings extracted for easy translation
- Date, number, and currency formatting localized
- Right-to-left layout support in CSS (though not needed for English)
- Locale detection and switching architecture

**Rationale**: 
- Prepares for future expansion to other regions
- Minimal additional cost for MVP
- Better code organization
- Industry best practice

**Trade-offs Considered**: 
- Considered full i18n from launch but chose to defer for MVP focus
- Considered blocking i18n but chose preparatory approach for future flexibility

## Security Measures

**Decision**: Implement comprehensive security:
- Input validation and sanitization
- Output encoding to prevent XSS
- CSRF protection on state-changing operations
- Rate limiting on authentication and API endpoints
- Secure headers (Helmet-like via middleware)
- Dependency scanning and updates
- HTTPS enforcement
- JWT best practices (short expiration, secure storage)
- File upload validation (type, size, scanning)
- SQL injection prevention (ORM/parameterized queries)
- Authentication and authorization checks
- API key and secret management
- Regular security audits

**Rationale**: 
- Protects user data and platform integrity
- Prevents common web vulnerabilities
- Builds trust with users
- Required for handling payments and personal data
- Compliance with regulations like GDPR

**Trade-offs Considered**: 
- Considered WAF but chose application-layer security for more control
- Considered basic security but chose comprehensive approach for financial platform
- Considered security as afterthought but chose proactive approach for trust building

## Data Backup and Recovery

**Decision**: Implement backup strategy:
- Supabase provides automatic backups
- Point-in-time recovery (PITR) available
- Manual export capabilities for critical data
- Recovery time objectives (RTO) and recovery point objectives (RPO) defined
- Regular restore testing

**Rationale**: 
- Protects against data loss
- Ensures business continuity
- Required for financial and personal data
- Industry best practice

**Trade-offs Considered**: 
- Considered self-managed backups but chose Supabase for reliability
- Considered no backup strategy but chose proactive approach for data safety
- Considered weekly backups but chose continuous backup approach for minimal data loss

## Scalability Planning

**Decision**: Design for horizontal scaling:
- Stateless API services
- Database connection pooling
- Caching to reduce database load
- CDN for static assets
- Microservice-ready architecture
- Database sharding strategy documented
- Load testing plan

**Rationale**: 
- Prepares for growth to 100,000+ farms
- Enables handling traffic spikes
- Reduces single points of failure
- Cost-effective scaling

**Trade-offs Considered**: 
- Considered premature optimization but chose prudent scalability for agricultural platform
- Considered monolithic architecture but chose modular approach for team scaling
- Considered no scalability planning but chose proactive approach for long-term success

## Technical Debt Management

**Decision**: Track and manage technical debt

**Rationale**: 
- Prevents debt accumulation beyond manageable levels
- Maintains development velocity
- Ensures long-term platform health
- Industry best practice

## API Design
**Decision**: Follow RESTful principles with pragmatic adaptations:
- Resource-based URLs
- Standard HTTP methods (GET, POST, PUT, PATCH, DELETE)
- Proper HTTP status codes
- JSON request/response bodies
- Pagination, filtering, and sorting conventions
- Versioning through URL path (/api/v1/)
- Comprehensive API documentation (OpenAPI/Swagger)
- Consistent error response format
- Idempotency where appropriate
- Request/response validation

**Rationale**: 
- Predictable and intuitive API
- Easy to consume and document
- Leverages HTTP standards
- Facilitates integration with third parties
- Industry best practice

**Trade-offs Considered**: 
- Considered GraphQL but chose REST for simpler caching and debugging
- Considered RPC but chose REST for better web integration
- Considered no versioning but chose path versioning for clarity

## WebSocket Replacement: Supabase Realtime
**Decision**: Use Supabase Realtime instead of raw WebSockets.

**Rationale**: 
- Built-in presence and broadcasting
- Automatic reconnection handling
- Integration with database row-level security
- Simpler API than raw WebSockets
- Handles scaling and message ordering
- Change logs for debugging

**Trade-offs Considered**: 
- Considered Socket.IO but chose Supabase Realtime for better Supabase integration
- Considered raw WebSockets but chose Supabase Realtime for easier implementation
- Considered Firebase Realtime Database but chose Supabase for PostgreSQL preference

## International Standards Compliance
**Decision**: Design for compliance with relevant standards:

**Rationale**: 

## International Standards Compliance

**Decision**: Design for compliance with relevant standards:

- GDPR for data protection and privacy
- PCI DSS for payment handling (via Stripe)
- WCAG 2.1 AA for accessibility
- ISO 27001 principles for information security
- UK-specific agricultural regulations (FSA, DEFRA, etc.)
- Electronic Commerce Regulations
- Consumer Rights Act

**Rationale**: 
- Legal operation in target markets
- Builds trust with users and partners
- Reduces legal and financial risk
- Often improves overall quality and security
- Required for partnerships with enterprises and government

**Trade-offs Considered**: 
- Considered delaying compliance but chose proactive approach for regulated industry
- Considered minimum viable compliance but chose comprehensive approach for trust building
- Considered compliance as afterthought but chose proactive approach for quality

**Rationale**: 
- Ensures code quality and consistency
- Enables collaboration and code sharing
- Provides safety net for changes
- Improves onboarding experience
- Industry best practice for team development

**Trade-offs Considered**: 
- Considered trunk-based development but chose GitHub Flow for simplicity
- Considered no code review but chose mandatory review for quality
- Considered manual testing but chose automated testing for reliability
- Considered no documentation but chose proactive approach for maintainability

## Project Documentation
**Decision**: Maintain comprehensive documentation:
- This DECISIONS.md file for architectural decisions
- API documentation (OpenAPI/Swagger)
- Component library documentation (Storybook optional)
- Setup and deployment instructions
- Contributing guidelines
- Architecture diagrams
- Database schema documentation
- User guides and tutorials
- Runbooks for operations

**Rationale**: 
- Reduces knowledge sharing overhead
- Enables onboarding of new team members
- Preserves institutional knowledge
- Facilitates maintenance and debugging
- Industry best practice

**Trade-offs Considered**: 
- Considered minimal documentation but chose comprehensive approach for maintainability
- Considered documentation as afterthought but chose proactive approach for quality
- Considered external wiki but chose code-adjacent documentation for consistency

## Conclusion

These decisions form the foundation of a production-ready, scalable, and maintainable platform that fulfills the AgroNet UK vision while following industry best practices. Each decision balances technical excellence with business needs, considering both short-term delivery and long-term sustainability.

The platform is designed to evolve from MVP to enterprise-scale solution while maintaining code quality, security, and user experience throughout its lifecycle.
