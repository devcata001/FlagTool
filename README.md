# FlagTool - HTTP Header CTF Challenge Solver

An automated tool to solve all flags from the HTTP Header CTF Challenge at http://147.93.72.212:5001

## Installation

```bash
npm install
```

## Usage

```bash
npm start
```

or

```bash
node index.js
```

## Progress

### Solved Challenges (6/14 flags):

✅ **Classwork 1** - Headers & Methods (GET)

- FLAG: `FLAG{headers_unlock_the_door_2025}`

✅ **Classwork 2** - API Keys & JSON Body (POST)

- FLAG: `FLAG{post_json_apikey_verified}`

✅ **Classwork 3** - Multi-layer Validation (POST)

- FLAG: `FLAG{multi_layer_validation_crushed}`

✅ **Classwork 4** - CORS Preflight (OPTIONS)

- FLAG: `FLAG{cors_preflight_mastered_2025}`

✅ **Classwork 9** - Expert Level

- FLAG: `FLAG{rate_limit_bypass_token_owned}`

✅ **Classwork 10** - Master Challenge

- FLAG: `FLAG{header_order_is_absolute_power}`

### Pending Challenges:

⏳ **Classwork 5** - JWT + Cookies (PUT/PATCH/DELETE)

- Requires valid login credentials for sessionid cookie

⏳ **Classwork 6** - Full Auth Stack (DELETE)

- Requires valid login credentials for sessionid cookie

❌ **Classwork 7** - Rate Limiting (endpoint not found)

❌ **Classwork 8** - Advanced Patterns (endpoint not found)

## Notes

- Total flags available: 14
- Flags captured: 6
- The script uses proper HTTP headers including `User-Agent: curl/7.68.0` to bypass browser restrictions
- Login endpoint requires credentials that may need to be discovered through other challenges
- Some challenges (7, 8) may not exist or require different endpoints

## Features

- Automatically tries all classwork challenges
- Handles multiple authentication methods
- Retries with different parameters when needed
- Displays captured flags in a nice format
- Provides summary statistics at the end
