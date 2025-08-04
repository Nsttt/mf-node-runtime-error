// Remote data service that can be consumed by other apps
export default async function getRemoteData() {
  // Simulate async data fetching
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return {
    id: Math.floor(Math.random() * 1000),
    message: 'Data from remote service',
    timestamp: new Date().toISOString(),
    items: [
      { name: 'Item 1', value: 42 },
      { name: 'Item 2', value: 84 },
      { name: 'Item 3', value: 126 }
    ]
  };
}

export async function processData(data) {
  // Simulate data processing
  await new Promise(resolve => setTimeout(resolve, 50));
  
  return {
    ...data,
    processed: true,
    processedAt: new Date().toISOString()
  };
}