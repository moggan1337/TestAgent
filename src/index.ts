export class TestGenerator {
  generateUnit(functionName: string): string {
    return `describe('${functionName}', () => {
  it('should work', () => {
    expect(${functionName}()).toBeDefined();
  });
});`;
  }
  generateIntegration(apiPath: string): string {
    return `describe('${apiPath}', () => {
  it('GET /${apiPath}', async () => {
    const res = await request(app).get('/${apiPath}');
    expect(res.status).toBe(200);
  });
});`;
  }
}
export default TestGenerator;
