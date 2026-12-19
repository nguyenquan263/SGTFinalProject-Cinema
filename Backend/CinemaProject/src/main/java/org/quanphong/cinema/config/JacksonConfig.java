package org.quanphong.cinema.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import tools.jackson.databind.MapperFeature;
import tools.jackson.databind.cfg.DateTimeFeature;
import tools.jackson.databind.json.JsonMapper;
import tools.jackson.databind.module.SimpleModule;
import tools.jackson.databind.ser.std.ToStringSerializer;

/**
 * Keeps the JSON produced by Jackson 3 identical to what the web clients
 * were built against (Jackson 2 defaults):
 * <ul>
 * <li>java.sql.Date is written as "yyyy-MM-dd" and java.sql.Time as
 * "HH:mm:ss" (Jackson 3 would write an ISO-8601 timestamp for dates);</li>
 * <li>any other java.util.Date is written as epoch milliseconds;</li>
 * <li>property names come from the getters (getRevenue() -&gt; "revenue").</li>
 * </ul>
 */
@Configuration
public class JacksonConfig {

	@Bean
	public JsonMapper jsonMapper() {
		SimpleModule sqlDates = new SimpleModule("cinema-sql-dates");
		sqlDates.addSerializer(java.sql.Date.class, ToStringSerializer.instance);
		sqlDates.addSerializer(java.sql.Time.class, ToStringSerializer.instance);

		return JsonMapper.builder()
				.enable(DateTimeFeature.WRITE_DATES_AS_TIMESTAMPS)
				.disable(MapperFeature.FIX_FIELD_NAME_UPPER_CASE_PREFIX)
				.addModule(sqlDates)
				.build();
	}
}
