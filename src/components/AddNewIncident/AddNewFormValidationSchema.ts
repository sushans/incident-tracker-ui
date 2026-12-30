import { z } from "zod";


export const AddNewFormValidationSchema =  z.strictObject({
  title : z.string()
  .trim()
  .min(3, 'title must be at least 3 characters long')
  .max(100, 'title cano not be more than 100 chaaraters')
});

