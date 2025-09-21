'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/leverage-knowledge-tool-access.ts';
import '@/ai/flows/analyze-selected-solution.ts';
import '@/ai/flows/generate-initial-problems.ts';
import '@/ai/flows/generate-potential-solutions.ts';
import '@/ai/flows/define-and-explain-word.ts';
import '@/ai/flows/find-existing-solutions.ts';
import '@/ai/flows/refine-idea.ts';
import '@/ai/flows/generate-patent-summary.ts';
