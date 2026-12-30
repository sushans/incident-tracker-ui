import { z } from "zod";


export const AddNewFormValidationSchema =  z.strictObject({
  title : z.string()
  .trim()
  .min(3, 'Title must be at least 3 characters long')
  .max(100, 'Title cannot exceed 100 characters.')
});

