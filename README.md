# Node.js Module Federation with Rspack

A monorepo demonstrating Module Federation between two Node.js backend applications using Rspack.

## Architecture

- **Host App** (port 3001): Main application that consumes services from the remote app
- **Remote App** (port 3002): Exposes data services and utilities via Module Federation

## Setup

```bash
# Install dependencies
pnpm install

# Start both apps in development mode
pnpm dev

# Or start individually
cd apps/remote && pnpm dev
cd apps/host && pnpm dev
```

## Module Federation Configuration

### Host App
- Consumes `remote/dataService` from the remote app
- Available at `http://localhost:3001`

### Remote App  
- Exposes `./dataService` and `./utils` modules
- Available at `http://localhost:3002`

## API Endpoints

### Host App (localhost:3001)
- `GET /` - Host app status
- `GET /remote-data` - Fetches data using remote service via Module Federation

### Remote App (localhost:3002)
- `GET /` - Remote app status  
- `GET /data` - Direct access to data service
- `GET /health` - Health check

## Testing

```bash
# Test remote app directly
curl http://localhost:3002/
curl http://localhost:3002/data  
curl http://localhost:3002/health

# Test host app (including Module Federation)
curl http://localhost:3001/
curl http://localhost:3001/remote-data
```

## Module Federation Usage

The host app dynamically imports and uses the remote data service:

```javascript
const { getRemoteData } = await import('remote/dataService');
const data = await getRemoteData();
```