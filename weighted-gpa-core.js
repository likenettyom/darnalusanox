(function attachGradebookCore(root) {
  const PASSING_PERCENTAGE = 50; // Legacy percentage scale: 10/20 = 50%.
  const PASS_MARK = 10;
  const MAX_GRADE = 20;
  const examWeights = Object.freeze(Array.from({length: 20}, (_, index) => (index + 1) * 5));
  const stableNumber = value => Number(value.toFixed(10));
  const isHalfPoint = grade => Number.isFinite(grade) && grade >= 0 && grade <= MAX_GRADE
    && Number.isInteger(grade * 2);
  const nextHalfPoint = grade => Math.ceil(stableNumber(grade * 2)) / 2;

  // Legacy helpers are retained for the separate percentage calculator and for
  // migrating gradebooks created by older releases.
  function isValidSubject(subject) {
    if (!subject || typeof subject.name !== 'string' || !subject.name.trim()) return false;
    const credits = Number(subject.credits);
    const percentage = Number(subject.percentage);
    return subject.credits !== '' && Number.isInteger(credits) && credits >= 1 && credits <= 10
      && subject.percentage !== '' && Number.isFinite(percentage) && percentage >= 0 && percentage <= 100;
  }

  function isPassingPercentage(value) {
    return Number.isFinite(value) && value >= PASSING_PERCENTAGE;
  }

  function summarize(subjects) {
    const list = Array.isArray(subjects) ? subjects : [];
    const valid = list.filter(isValidSubject);
    const totalCredits = valid.reduce((sum, subject) => sum + Number(subject.credits), 0);
    const weightedPoints = valid.reduce((sum, subject) => sum + Number(subject.percentage) * Number(subject.credits), 0);
    const average = totalCredits > 0 ? weightedPoints / totalCredits : null;
    return {
      average,
      totalCredits,
      validCount: valid.length,
      totalCount: list.length,
      invalidCount: list.length - valid.length,
      weightedPoints,
      passing: average === null ? null : isPassingPercentage(average),
    };
  }

  function assessSubject(subject, blockSummary) {
    if (!isValidSubject(subject)) return {status: 'incomplete', requiredPercentage: null};
    const percentage = Number(subject.percentage);
    const credits = Number(subject.credits);
    if (isPassingPercentage(percentage)) return {status: 'passed', requiredPercentage: null};
    if (!blockSummary || blockSummary.invalidCount > 0 || blockSummary.average === null) {
      return {status: 'pending', requiredPercentage: null};
    }
    if (blockSummary.average >= PASSING_PERCENTAGE) return {status: 'compensated', requiredPercentage: null};
    const otherWeightedPoints = blockSummary.weightedPoints - percentage * credits;
    const requiredPercentage = (PASSING_PERCENTAGE * blockSummary.totalCredits - otherWeightedPoints) / credits;
    return requiredPercentage <= 100
      ? {status: 'below', requiredPercentage: Math.max(percentage, requiredPercentage)}
      : {status: 'impossible-alone', requiredPercentage};
  }

  function isValidSubjectInfo(subject) {
    if (!subject || typeof subject.name !== 'string' || !subject.name.trim()) return false;
    const credits = Number(subject.credits);
    return subject.credits !== '' && Number.isInteger(credits) && credits >= 1 && credits <= 10;
  }

  function summarizeWeightedSubject(subject) {
    if (!isValidSubjectInfo(subject) || !Array.isArray(subject.assessments) || subject.assessments.length === 0) {
      return {valid: false, complete: false, credits: 0, earnedGrade: 0, finalGrade: null,
        earnedCreditPoints: 0, remainingWeightedCredits: 0, remainingWeight: 0, invalidAssessments: true};
    }

    const assessments = subject.assessments;
    const weights = assessments.map(item => Number(item?.weight));
    const weightsValid = weights.every(weight => Number.isFinite(weight) && weight > 0 && weight <= 100)
      && Math.abs(weights.reduce((sum, weight) => sum + weight, 0) - 100) < 1e-8;
    if (!weightsValid) {
      return {valid: false, complete: false, credits: Number(subject.credits), earnedGrade: 0,
        finalGrade: null, earnedCreditPoints: 0, remainingWeightedCredits: 0,
        remainingWeight: 0, invalidAssessments: true};
    }

    let earnedGrade = 0;
    let completedWeight = 0;
    let invalidAssessments = false;
    for (const assessment of assessments) {
      const raw = assessment.grade;
      if (raw === '' || raw === null || raw === undefined) continue;
      const grade = Number(raw);
      if (!Number.isFinite(grade) || grade < 0 || grade > MAX_GRADE) {
        invalidAssessments = true;
        continue;
      }
      const weight = Number(assessment.weight);
      earnedGrade += grade * weight / 100;
      completedWeight += weight;
    }

    const credits = Number(subject.credits);
    const remainingWeight = Math.max(0, 100 - completedWeight);
    const complete = !invalidAssessments && Math.abs(completedWeight - 100) < 1e-8;
    return {
      valid: !invalidAssessments,
      complete,
      credits,
      earnedGrade: stableNumber(earnedGrade),
      finalGrade: complete ? stableNumber(earnedGrade) : null,
      earnedCreditPoints: stableNumber(earnedGrade * credits),
      remainingWeight,
      remainingWeightedCredits: stableNumber(remainingWeight / 100 * credits),
      invalidAssessments,
    };
  }

  // The gradebook's main unit is a credit-point: grade × assessment weight × ECTS.
  // The block target is ECTS × 10, with grades on the 0–20 scale.
  function summarizeWeightedBlock(subjects) {
    const list = Array.isArray(subjects) ? subjects : [];
    const details = list.map(subject => ({subject, result: summarizeWeightedSubject(subject)}));
    const valid = details.filter(item => isValidSubjectInfo(item.subject));
    const totalCredits = valid.reduce((sum, item) => sum + Number(item.subject.credits), 0);
    const earnedCreditPoints = stableNumber(valid.reduce((sum, item) => sum + item.result.earnedCreditPoints, 0));
    const remainingWeightedCredits = stableNumber(valid.reduce((sum, item) => sum + item.result.remainingWeightedCredits, 0));
    const incompleteCount = details.filter(item => !item.result.complete || !item.result.valid).length;
    const invalidCount = details.filter(item => !isValidSubjectInfo(item.subject) || item.result.invalidAssessments).length;
    const complete = list.length > 0 && invalidCount === 0 && incompleteCount === 0;
    const thresholdPoints = totalCredits * PASS_MARK;
    const deficit = stableNumber(Math.max(0, thresholdPoints - earnedCreditPoints));
    const requiredRemainingAverage = remainingWeightedCredits > 0
      ? stableNumber(Math.max(0, deficit / remainingWeightedCredits))
      : null;

    return {
      totalCredits,
      earnedCreditPoints,
      thresholdPoints,
      deficit,
      remainingWeightedCredits,
      requiredRemainingAverage,
      validCount: details.filter(item => item.result.complete && item.result.valid).length,
      totalCount: list.length,
      invalidCount,
      complete,
      average: complete && totalCredits > 0 ? earnedCreditPoints / totalCredits : null,
      passing: complete ? earnedCreditPoints >= thresholdPoints : null,
      details,
    };
  }

  function summarizeWeightedSubjects(subjects) {
    const list = Array.isArray(subjects) ? subjects : [];
    const details = list.map(subject => ({subject, result: summarizeWeightedSubject(subject)}));
    const complete = details.filter(item => item.result.complete && item.result.valid && isValidSubjectInfo(item.subject));
    const totalCredits = complete.reduce((sum, item) => sum + item.result.credits, 0);
    const weightedPoints = stableNumber(complete.reduce((sum, item) => sum + item.result.finalGrade * item.result.credits, 0));
    const average = totalCredits > 0 ? weightedPoints / totalCredits : null;
    return {
      average,
      totalCredits,
      validCount: complete.length,
      totalCount: list.length,
      invalidCount: list.length - complete.length,
      weightedPoints,
      passing: average === null ? null : average >= PASS_MARK,
    };
  }

  function assessWeightedSubject(subject, blockSummary) {
    const subjectResult = summarizeWeightedSubject(subject);
    if (!isValidSubjectInfo(subject) || subjectResult.invalidAssessments) return {status: 'incomplete', requiredGrade: null};
    if (!subjectResult.complete) return {status: 'pending', requiredGrade: null};
    if (subjectResult.finalGrade >= PASS_MARK) return {status: 'passed', requiredGrade: null};
    if (!blockSummary || !blockSummary.complete) return {status: 'pending', requiredGrade: null};
    if (blockSummary.passing) return {status: 'compensated', requiredGrade: null};

    const otherPoints = blockSummary.earnedCreditPoints - subjectResult.earnedCreditPoints;
    const requiredGrade = (blockSummary.thresholdPoints - otherPoints) / subjectResult.credits;
    return requiredGrade <= MAX_GRADE
      ? {status: 'below', requiredGrade: Math.max(subjectResult.finalGrade, requiredGrade)}
      : {status: 'impossible-alone', requiredGrade};
  }

  function requiredRemainingGrade(earnedGrade, remainingWeight, passMark = PASS_MARK) {
    if (!Number.isFinite(earnedGrade) || earnedGrade < 0 || earnedGrade > MAX_GRADE
      || !Number.isFinite(remainingWeight) || remainingWeight <= 0 || remainingWeight > 100
      || !Number.isFinite(passMark) || passMark < 0 || passMark > MAX_GRADE) {
      return {status: 'invalid', required: null};
    }
    const required = stableNumber((passMark - earnedGrade) * 100 / remainingWeight);
    if (required <= 0) return {status: 'secured', required: 0};
    if (required > MAX_GRADE) return {status: 'impossible', required};
    return {status: 'required', required: nextHalfPoint(required)};
  }

  function requiredFinalExam(currentPoints, examWeight, passMark = PASS_MARK) {
    const noCoursework = examWeight === 100 && Number.isNaN(currentPoints);
    if (!examWeights.includes(examWeight) || (!isHalfPoint(currentPoints) && !noCoursework)) {
      return {status: 'invalid', required: null};
    }
    const earned = examWeight === 100 ? 0 : currentPoints * (100 - examWeight) / 100;
    return requiredRemainingGrade(earned, examWeight, passMark);
  }

  root.UFARGradebookCore = Object.freeze({
    PASSING_PERCENTAGE,
    PASS_MARK,
    MAX_GRADE,
    examWeights,
    isValidSubject,
    isPassingPercentage,
    summarize,
    assessSubject,
    isValidSubjectInfo,
    summarizeWeightedSubject,
    summarizeWeightedBlock,
    summarizeWeightedSubjects,
    assessWeightedSubject,
    isHalfPoint,
    requiredRemainingGrade,
    requiredFinalExam,
  });
})(globalThis);
