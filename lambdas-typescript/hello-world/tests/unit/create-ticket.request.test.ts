import { describe, it, expect } from '@jest/globals';
import { CreateTicketRequest, createTicketRequestSchema } from '../../create-ticket.request';

describe('createTicketRequestSchema', () => {

    const validCreateTicketRequest = {
        userEmail: 'user@example.com',
        reason: 'Technical Issue',
        subReason: 'Cannot login',
        description: 'I cannot access my account',
        ccEmails: ['manager@example.com']
    }
    
    it('should accept valid request', () => {
        // GIVEN
        const validCreateTicketRequest: CreateTicketRequest = {
            userEmail: 'user@example.com',
            reason: 'Technical Issue',
            subReason: 'Cannot login',
            description: 'I cannot access my account',
            ccEmails: ['manager@example.com']
        }

        // WHEN
        const result = createTicketRequestSchema.safeParse(validCreateTicketRequest);

        // THEN
        expect(result.success).toBe(true);
    });

    it.each(['', '  ', 'notAnEmail'])('should reject blank email: %s', (invalidEmail) => {
        // GIVEN
        const invalidRequest: CreateTicketRequest = { ...validCreateTicketRequest, userEmail: invalidEmail };

        // WHEN
        const result = createTicketRequestSchema.safeParse(invalidRequest);

        // THEN
        expect(result.success).toBe(false);
        expect(result.error!.issues[0].path).toEqual(['userEmail']);
    });

    it.each(['', '  '])('should reject blank reason: %s', (invalidReason) => {
        // GIVEN
        const invalidRequest: CreateTicketRequest = { ...validCreateTicketRequest, reason: invalidReason };

        // WHEN
        const result = createTicketRequestSchema.safeParse(invalidRequest);

        // THEN
        expect(result.success).toBe(false);
        expect(result.error!.issues[0].path).toEqual(['reason']);
    });

    it.each(['', '  '])('should reject blank subReason: %s', (invalidSubReason) => {
        // GIVEN
        const invalidRequest: CreateTicketRequest = { ...validCreateTicketRequest, subReason: invalidSubReason };

        // WHEN
        const result = createTicketRequestSchema.safeParse(invalidRequest);

        // THEN
        expect(result.success).toBe(false);
        expect(result.error!.issues[0].path).toEqual(['subReason']);
    });

    it.each(["", "  "])('should reject blank description: %s', (invalidDescription) => {
        // GIVEN
        const invalidRequest = { ...validCreateTicketRequest, description: invalidDescription };

        // WHEN
        const result = createTicketRequestSchema.safeParse(invalidRequest);

        // THEN
        expect(result.success).toBe(false);
        expect(result.error!.issues[0].path).toEqual(['description']);
    });

    it('should reject description over 35,000 characters', () => {
        // GIVEN
        const invalidRequest = { ...validCreateTicketRequest, description: 'a'.repeat(35_001) };

        // WHEN
        const result = createTicketRequestSchema.safeParse(invalidRequest);

        // THEN
        expect(result.success).toBe(false);
        expect(result.error!.issues[0].path).toEqual(['description']);
    });

    it('should accept request without ccEmails', () => {
        // GIVEN
        const invalidRequest = { ...validCreateTicketRequest, ccEmails: undefined };

        // WHEN
        const result = createTicketRequestSchema.safeParse(invalidRequest);

        // THEN
        expect(result.success).toBe(true);
    });

    it('should accept request with 1 ccEmails', () => {
        // GIVEN
        const invalidRequest = { ...validCreateTicketRequest, ccEmails: ['a@x.com', 'b@x.com'] };

        // WHEN
        const result = createTicketRequestSchema.safeParse(invalidRequest);

        // THEN
        expect(result.success).toBe(true);
    });

    it('should reject when ccEmails is more than 3', () => {
        // GIVEN
        const invalidRequest = { ...validCreateTicketRequest, ccEmails: ['a@x.com', 'b@x.com', 'c@x.com', 'd@x.com'] };

        // WHEN
        const result = createTicketRequestSchema.safeParse(invalidRequest);

        // THEN
        expect(result.success).toBe(false);
        expect(result.error!.issues[0].path).toEqual(['ccEmails']);
    });

});