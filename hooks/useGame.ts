import { useCallback, useEffect, useRef, useState } from "react";
import { IGetProfilesResponse, IProfile } from "@/src/api";
import { Maybe } from "@/utils";
import { getRandomIndices, getRandomInt } from "@/utils/base/helpers";

export type GameMode = "timed" | "practice";
export type GameStatus = "idle" | "active" | "finished";
export type RoundStatus = "idle" | "active" | "correct" | "wrong" | "timeout";

interface IGameRound {
  correct: IProfile;
  options: IProfile[];
}

interface IGameStats {
  totalGames: number;
  correctAnswers: number;
}

export interface IUseGame {
  currentRound: Maybe<IGameRound>;
  stats: IGameStats;
  timeLeft: number;
  amount?: number;
  gameStatus: GameStatus;
  roundStatus: RoundStatus;
  selectedId?: Maybe<string>;
  currentMode(): string;
  nextRound(): void;
  checkTheAnswer(profile?: IProfile): RoundStatus | undefined;
}

export const useGame = (
  profiles?: Maybe<IGetProfilesResponse[]>,
  mode: GameMode = "practice",
  roundTime: number = 10,
  amount: number = 6,
): IUseGame => {
  const [currentRound, setCurrentRound] =
    useState<Maybe<IGameRound>>(undefined);
  const [stats, setStats] = useState<IGameStats>({
    totalGames: 0,
    correctAnswers: 0,
  });
  const [timeLeft, setTimeLeft] = useState(roundTime);
  const [gameStatus, setGameStatus] = useState<GameStatus>("idle");
  const [roundStatus, setRoundStatus] = useState<RoundStatus>("idle");
  const [selectedId, setSelectedId] = useState<Maybe<string>>();

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const finishGame = useCallback(() => {
    stopTimer();
    setGameStatus("finished");
  }, [stopTimer]);

  const startTimer = useCallback(() => {
    if (mode !== "timed") return;
    stopTimer();
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          finishGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [finishGame, mode, stopTimer]);

  const createRound = useCallback(() => {
    if (!profiles?.length) return;

    const indices = getRandomIndices(amount, profiles.length);
    const correctIndex = getRandomInt(indices.length);
    const correct = profiles[indices[correctIndex]];
    const options = indices.map((i) => profiles[i]);

    setSelectedId(undefined);
    setCurrentRound({ correct, options });
    setRoundStatus("active");
  }, [amount, profiles]);

  const startGame = useCallback(() => {
    if (!profiles?.length) return;
    stopTimer();
    setStats({
      totalGames: 0,
      correctAnswers: 0,
    });

    setGameStatus("active");
    createRound();

    if (mode === "timed") {
      setTimeLeft(roundTime);
      startTimer();
    }
  }, [createRound, mode, profiles?.length, roundTime, startTimer, stopTimer]);

  const nextRound = useCallback(() => {
    if (gameStatus !== "active") return;
    createRound();
  }, [createRound, gameStatus]);

  const checkTheAnswer = useCallback(
    (profile?: IProfile): RoundStatus | undefined => {
      if (!currentRound || !profile) return;
      if (gameStatus !== "active") return;

      const isCorrect = profile.id === currentRound.correct.id;
      const nextStatus: RoundStatus = isCorrect ? "correct" : "wrong";

      setSelectedId(profile?.id);
      setRoundStatus(nextStatus);

      setStats((prev) => ({
        totalGames: prev.totalGames + 1,
        correctAnswers: isCorrect
          ? prev.correctAnswers + 1
          : prev.correctAnswers,
      }));

      return nextStatus;
    },
    [currentRound, gameStatus],
  );

  const currentMode = useCallback(() => {
    switch (mode) {
      case "timed":
        return "Timed Mode";
      case "practice":
        return "Practice Mode";
      default:
        return "";
    }
  }, [mode]);

  useEffect(() => {
    startGame();

    return () => {
      finishGame();
    };
  }, [startGame, finishGame]);

  return {
    currentRound,
    stats,
    timeLeft,
    amount,
    gameStatus,
    roundStatus,
    selectedId,
    currentMode,
    nextRound,
    checkTheAnswer,
  };
};
