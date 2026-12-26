import { defineConfig } from 'sanity';
import { presentationTool } from 'sanity/presentation';
import { structureTool } from 'sanity/structure';

import { presentation } from './src/sanity/presentation';
import { dataset, projectId } from './src/sanity/project';
import { schemas } from './src/sanity/schemas';
import { isSingleton, structure } from './src/sanity/structure';

const singletonActions = new Set(['publish', 'discardChanges', 'restore']);

export default defineConfig({
  title: 'Parafin',
  basePath: '/studio',
  projectId,
  dataset,
  plugins: [structureTool({ title: 'Innhold', structure }), presentationTool(presentation)],
  schema: { types: schemas },
  document: {
    newDocumentOptions: (options) => options.filter(({ templateId }) => !isSingleton(templateId)),
    actions: (actions, { schemaType }) =>
      isSingleton(schemaType)
        ? actions.filter(({ action }) => action && singletonActions.has(action))
        : actions,
  },
});
