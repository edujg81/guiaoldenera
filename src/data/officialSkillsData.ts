import type { ApiSkill } from '../types-api';
import { API_SKILLS_DATA } from './apiSkillsData';
import { SKILL_SELECTION_GUIDES } from './subskillsRecommendationData';

export interface SkillLocalExtras {
  category: 'Común' | 'Clase' | 'Facción';
  faction?: 'Mazmorra' | 'Cisma' | 'Colmena' | 'Templo' | 'Foresta' | 'Necrópolis';
  selectionGuide?: typeof SKILL_SELECTION_GUIDES[string];
  startingHeroes?: string[];
  requiredByClasses?: string[];
}

export const OFFICIAL_SKILLS_DATA: (ApiSkill & SkillLocalExtras)[] =
  API_SKILLS_DATA.map((skill) => {
    const guide = SKILL_SELECTION_GUIDES[skill.id];

    return {
      ...skill,
      category:
        skill.skillType === 'Class'
          ? 'Clase'
          : skill.skillType === 'Faction'
            ? 'Facción'
            : 'Común',
      faction:
        skill.id === 'skill_faction_demons'
          ? 'Colmena'
          : skill.id === 'skill_faction_dungeon'
            ? 'Mazmorra'
            : skill.id === 'skill_faction_humans'
              ? 'Templo'
              : skill.id === 'skill_faction_nature'
                ? 'Foresta'
                : skill.id === 'skill_faction_undead'
                  ? 'Necrópolis'
                  : skill.id === 'skill_faction_unfrozen'
                    ? 'Cisma'
                    : undefined,
      selectionGuide: guide,
      startingHeroes: [],
      requiredByClasses: [],
    };
  });
