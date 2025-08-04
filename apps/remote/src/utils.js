// Utility functions that can be shared via Module Federation
export function formatResponse(data, status = 'success') {
  return {
    status,
    data,
    timestamp: new Date().toISOString(),
    source: 'remote-app'
  };
}

export function validatePayload(payload, requiredFields = []) {
  const errors = [];
  
  for (const field of requiredFields) {
    if (!payload[field]) {
      errors.push(`Missing required field: ${field}`);
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

export function generateId() {
  return `remote_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}