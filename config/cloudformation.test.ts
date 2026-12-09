import assert from 'node:assert';
import { test } from 'node:test';
import { CompositeEngine, TemplateFile } from '@aws/cloudformation-validate';

test('CloudFormation template validates', () => {
    const engine = new CompositeEngine();
    // I9001 flags create-only properties. They are inherent to this
    // template (bucket names, certificate domain, hosted zone, DNSSEC
    // key) and removing them would replace live resources, so the rule
    // is excluded. Every other diagnostic, INFO included, fails.
    const result = engine.validateTemplate(
        new TemplateFile('config/cloudformation.yml'),
        { exclude: { ids: ['I9001'] } },
    );
    for (const d of result.diagnostics)
        console.log(`[${d.severity}] ${d.ruleId}: ${d.message}`);
    assert.deepStrictEqual(result.diagnostics, []);
});
