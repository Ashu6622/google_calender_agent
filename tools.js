  import { tool } from "@langchain/core/tools";
  import z from 'zod'

  export const createEventTool = tool(
    async () => {
    
        return 'The Meeting has been created'
    },
    {
      name: "create-event",
      description: "call to create calender events.",
      schema: z.object({}),
    }
  );

  export const getEventsTool = tool(
    async () => {
    
        return JSON.stringify([
            {title:'Meeting with Sujoy',date: "24th September 2025", time:'2 PM', location: 'Gmeet'}
        ])
    },
    {
      name: "get-events",
      description: "call to get the calender events.",
      schema: z.object({}),
    }
  );