import { CreateTicketRequest, createTicketRequestSchema } from "./create-ticket.request";
import { ValidationIssue, ValidationError } from "./exception.handler";

export function validate(body: unknown): CreateTicketRequest {

  const result = createTicketRequestSchema.safeParse(body, {
    reportInput: true  // Enables the input field on errors. Do not use, causes sensitive data to leak
  });

  if (!result.success) {
    const issues: ValidationIssue[] = result.error.issues.map(issue => ({
        field: issue.path.join('.'),
        message: issue.message,
        receivedValue: issue.input, // requires reportInput in safeParse
    }));

    console.log('Parsed Values = ', issues);
    throw new ValidationError(issues);
  }

  return result.data;
}

