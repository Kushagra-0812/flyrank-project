# AI Workflow Comparison

## Overview

This assignment compared building the same React settings form using two different prompting styles.

## Round One

I used a simple prompt: "Create a React settings form."

The generated code created a basic UI with name, email, theme, and save button. However, it did not include validation, accessibility improvements, or any feedback messages. The code worked but required manual review to identify missing functionality.

## Round Two

For the second attempt, I used a detailed prompt with clear requirements such as validation rules, labels, better structure, and verification. The generated form included validation for empty names and invalid email addresses, a success message after saving, and cleaner component structure.

## Comparison

The first version was faster to generate but required more manual review and improvements. The second version took more time to prompt but produced cleaner, more reliable code with fewer issues.

## AI Mistake I Found

The AI initially did not perform complete email validation and did not handle all edge cases. I reviewed the output and verified the form manually before considering it complete.

## Conclusion

This exercise showed that writing detailed prompts results in better code quality, fewer bugs, and less overall debugging effort compared to using a vague prompt.