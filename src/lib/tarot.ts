type Spread = "three"; // extend later (e.g., "celtic")

export type TarotCard = {
  id: string;
  name: string;
  meaningUpright: string;
  meaningReversed: string;
};

const deck: TarotCard[] = [
  { id: "0", name: "The Fool", meaningUpright: "New beginnings, innocence, free spirit.", meaningReversed: "Recklessness, holding back, risk without plan." },
  { id: "1", name: "The Magician", meaningUpright: "Manifestation, resourcefulness, power.", meaningReversed: "Manipulation, scattered energy." },
  { id: "2", name: "The High Priestess", meaningUpright: "Intuition, sacred knowledge, mystery.", meaningReversed: "Secrets, disconnection from intuition." },
  { id: "3", name: "The Empress", meaningUpright: "Fertility, abundance, nurturing.", meaningReversed: "Creative block, dependence on others." },
  { id: "4", name: "The Emperor", meaningUpright: "Authority, structure, leadership.", meaningReversed: "Rigidity, domination, inflexibility." },
  { id: "5", name: "The Hierophant", meaningUpright: "Tradition, spiritual wisdom, guidance.", meaningReversed: "Rebellion, personal belief, nonconformity." },
  { id: "6", name: "The Lovers", meaningUpright: "Union, choices, alignment of values.", meaningReversed: "Disharmony, imbalance, misalignment." },
  { id: "7", name: "The Chariot", meaningUpright: "Willpower, determination, direction.", meaningReversed: "Aggression, lack of control." },
  { id: "8", name: "Strength", meaningUpright: "Courage, compassion, inner strength.", meaningReversed: "Self-doubt, reactivity." },
  { id: "9", name: "The Hermit", meaningUpright: "Introspection, solitude, wisdom.", meaningReversed: "Isolation, withdrawal, lost way." },
  { id: "10", name: "Wheel of Fortune", meaningUpright: "Change, cycles, destiny.", meaningReversed: "Bad luck, resistance to change." },
  { id: "11", name: "Justice", meaningUpright: "Fairness, truth, cause and effect.", meaningReversed: "Unfairness, lack of accountability." },
  { id: "12", name: "The Hanged Man", meaningUpright: "Sacrifice, waiting, enlightenment.", meaningReversed: "Stalling, needless sacrifice." },
  { id: "13", name: "Death", meaningUpright: "Endings, transformation, rebirth.", meaningReversed: "Resistance to change, stagnation." },
  { id: "14", name: "Temperance", meaningUpright: "Balance, moderation, patience.", meaningReversed: "Imbalance, excess, lack of long-term vision." },
  { id: "15", name: "The Devil", meaningUpright: "Bondage, addiction, materialism.", meaningReversed: "Freedom, breaking free, reclaiming power." },
  { id: "16", name: "The Tower", meaningUpright: "Sudden upheaval, revelation, liberation.", meaningReversed: "Personal transformation, fear of change." },
  { id: "17", name: "The Star", meaningUpright: "Hope, faith, purpose.", meaningReversed: "Faithlessness, discouragement, insecurity." },
  { id: "18", name: "The Moon", meaningUpright: "Illusion, fear, anxiety.", meaningReversed: "Release of fear, repressed emotion." },
  { id: "19", name: "The Sun", meaningUpright: "Joy, success, celebration.", meaningReversed: "Inner child, feeling down, overly optimistic." },
  { id: "20", name: "Judgement", meaningUpright: "Absolution, rebirth, inner calling.", meaningReversed: "Lack of self awareness, doubt." },
  { id: "21", name: "The World", meaningUpright: "Fulfillment, harmony, completion.", meaningReversed: "Incomplete, seeking closure." }
];

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function drawTarot({ spread }: { spread: Spread }) {
  if (spread === "three") {
    const picks = shuffle(deck).slice(0, 3).map((c) => {
      const reversed = Math.random() < 0.5;
      return {
        id: c.id,
        name: c.name,
        reversed,
        meaning: reversed ? c.meaningReversed : c.meaningUpright
      };
    });
    const summary = "Three-card spread: past, present, future themes to reflect on.";
    return { spread, cards: picks, summary };
  }
  throw new Error("Unsupported spread");
}
