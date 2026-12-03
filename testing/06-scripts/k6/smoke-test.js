
import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8080';
const HEALTH_PATH = __ENV.HEALTH_PATH || '/actuator/health';

export const options = {
  vus: 1,
  iterations: 5,
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
  },
};

export default function () {
  const response = http.get(`${BASE_URL}${HEALTH_PATH}`);

  check(response, {
    'status is 200': (r) => r.status === 200,
    'response received': (r) => r.body !== null,
  });

  sleep(1);
}
