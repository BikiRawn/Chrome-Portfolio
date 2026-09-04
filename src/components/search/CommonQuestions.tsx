import { QuestionAccordion } from "./QuestionAccordion";
import { questions } from "@/data/portfolio";

/** "Common questions" block (left column, below Projects). */
export function CommonQuestions() {
  return (
    <section aria-labelledby="questions-heading">
      <h2 id="questions-heading" className="text-[20px] font-normal text-[#e8eaed]">
        Common questions
      </h2>
      <div className="mt-3 border-t border-[#3c4043]">
        {questions.map((item) => (
          <QuestionAccordion key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
