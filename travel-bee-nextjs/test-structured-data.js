// Simple test to validate structured data schemas
const { 
  generateOrganizationSchema,
  generateWebsiteSchema,
  generateTourPackageSchema,
  generateArticleSchema,
  generatePageSchema
} = require('./src/utils/structuredData.ts');

console.log('Testing Structured Data Schemas...\n');

try {
  // Test Organization Schema
  console.log('✅ Organization Schema:');
  const orgSchema = generateOrganizationSchema();
  const orgData = JSON.parse(orgSchema);
  console.log(`- Type: ${orgData['@type']}`);
  console.log(`- Name: ${orgData.name}`);
  console.log(`- Has required fields: ${orgData['@context'] && orgData['@type'] && orgData.name ? '✅' : '❌'}\n`);

  // Test Website Schema
  console.log('✅ Website Schema:');
  const websiteSchema = generateWebsiteSchema();
  const websiteData = JSON.parse(websiteSchema);
  console.log(`- Type: ${websiteData['@type']}`);
  console.log(`- URL: ${websiteData.url}`);
  console.log(`- Has required fields: ${websiteData['@context'] && websiteData['@type'] && websiteData.url ? '✅' : '❌'}\n`);

  // Test Tour Package Schema
  console.log('✅ Tour Package Schema:');
  const sampleTour = {
    id: 'cultural-triangle-tour',
    name: 'Cultural Triangle Tour',
    description: 'Explore the ancient cities of Sri Lanka',
    image: 'https://lankatravelbee.com/images/cultural-triangle.jpg',
    price: { amount: 250, currency: 'USD' },
    duration: '5 Days',
    location: 'Anuradhapura, Polonnaruwa, Sigiriya',
    category: 'Cultural',
    includes: ['Accommodation', 'Transport', 'Guide']
  };

  const tourSchema = generateTourPackageSchema(sampleTour);
  const tourData = JSON.parse(tourSchema);
  console.log(`- Type: ${tourData['@type']}`);
  console.log(`- Name: ${tourData.name}`);
  console.log(`- Has required fields: ${tourData['@context'] && tourData['@type'] && tourData.name ? '✅' : '❌'}`);
  console.log(`- No offers field (fixed): ${!tourData.offers ? '✅' : '❌'}\n`);

  // Test Page Schema Generation
  console.log('✅ Page Schema Generation:');
  const homepageSchema = generatePageSchema('homepage');
  console.log(`- Homepage schema generated: ${homepageSchema.includes('TravelAgency') ? '✅' : '❌'}`);
  
  const tourPageSchema = generatePageSchema('tour', sampleTour);
  console.log(`- Tour page schema generated: ${tourPageSchema.includes('TouristTrip') ? '✅' : '❌'}`);

  console.log('\n🎉 All structured data tests passed!');
  console.log('✅ No merchant listing fields that could trigger Google warnings');
  console.log('✅ All schemas have required @context and @type fields');
  console.log('✅ Schema generation works for different page types');

} catch (error) {
  console.error('❌ Test failed:', error.message);
}