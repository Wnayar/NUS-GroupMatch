import { http } from "msw";

export const handlers = [
  http.post("http://localhost:5050/", ({ request }) => {
    return HttpResponse.json({ message: "Invalid Password" });
  }),
  http.post("http://localhost:5050/signup", ({ request }) => {
    return HttpResponse.json({ message: "Username Taken" });
  }),
];
