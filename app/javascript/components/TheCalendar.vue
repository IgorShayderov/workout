<template>
  <section class="calendar">
    <h1 class="text-h4 q-mt-none q-mb-lg">
      Calendar
    </h1>

    <q-markup-table v-if="calendarData" flat bordered class="calendar__board">
      <caption class="q-pa-md text-weight-medium">{{ calendarData.caption }}</caption>
      <thead>
        <tr>
          <th v-for="weekday in weekDays" :key="weekday" scope="col" :aria-label="weekday">
            <abbr :title="weekday">{{ weekday.slice(0, 3) }}</abbr>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(week, weekIndex) in weeks" :key="weekIndex">
          <td v-for="(day, dayIndex) in week" :key="day.day_of_month_num">
            <q-btn
              unelevated
              no-caps
              :flat="!day.is_current_day"
              :color="day.is_current_day ? 'primary' : undefined"
              :label="day.day_of_month_num"
              :to="dateRoute(day, weekIndex * weekDays.length + dayIndex)"
              :data-count="day.day_of_month_num"
              :aria-current="day.is_current_day ? 'date' : undefined"
              class="calendar__day"
              :class="{ 'calendar__day_past': !day.is_current_month }"
            />
          </td>
        </tr>
      </tbody>
    </q-markup-table>
    <q-skeleton v-else bordered height="18rem" aria-label="Loading calendar" />
  </section>
</template>

<script>
import { mapActions } from 'vuex';

export default {
  created() {
    this.loadCalendarData().then((data) => {
      this.calendarData = data;
    });
  },
  data() {
    return {
      calendarData: null,
      date: new Date(),
      weekDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    };
  },
  methods: {
    ...mapActions('trainingPrograms', ['loadCalendarData']),
    dateRoute(day, dayIndex) {
      const firstCurrentDayIndex = this.calendarData.days.findIndex((entry) => entry.is_current_month);
      const monthOffset = day.is_current_month ? 0 : (dayIndex < firstCurrentDayIndex ? -1 : 1);
      const date = new Date(
        this.date.getFullYear(),
        this.date.getMonth() + monthOffset,
        day.day_of_month_num,
      );

      return {
        name: 'calendarDay',
        params: { year: date.getFullYear(), month: date.getMonth() + 1, day: date.getDate() },
      };
    },
  },
  computed: {
    weeks() {
      const { days, weeks_count: weekCount } = this.calendarData;
      const daysPerWeek = this.weekDays.length;

      return Array.from({ length: weekCount }, (_, index) => {
        const start = index * daysPerWeek;
        return days.slice(start, start + daysPerWeek);
      });
    },
  },
};
</script>

<style scoped>
.calendar {
  max-width: 52rem;
  margin-inline: auto;
}

.calendar__board :deep(table) {
  table-layout: fixed;
}

.calendar__board :deep(th),
.calendar__board :deep(td) {
  padding: 0.125rem;
  text-align: center;
}

.calendar__board abbr {
  text-decoration: none;
}

.calendar__day {
  width: 100%;
  min-height: 44px;
  padding-inline: 0;
}

.calendar__day_past {
  color: #58635d;
}
</style>
