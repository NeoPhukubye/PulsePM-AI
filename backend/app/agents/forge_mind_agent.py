from pathlib import Path
from app.services.llm_service import LLMService

class ForgeMindAgent:
    def __init__(self):
        self.llm = LLMService()
        self.prompts_dir = Path(__file__).resolve().parent.parent / "prompts"

    async def generate_plan(self, project_description: str):
        prompt_file = self.prompts_dir / "forgemind.txt"
        prompt_template = prompt_file.read_text()
        prompt = prompt_template.format(project_description=project_description)
        plan = await self.llm.generate(prompt)
        return plan

